import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.53.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface BookingRequest {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  startDate: string;
  endDate: string;
  numberOfTravelers: number;
  specialRequirements?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { 
        status: 405, 
        headers: { 'Content-Type': 'application/json', ...corsHeaders } 
      }
    );
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const bookingData: BookingRequest = await req.json();
    
    // Validate required fields
    if (!bookingData.fullName || !bookingData.email || !bookingData.phone || 
        !bookingData.destination || !bookingData.startDate || !bookingData.endDate) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { 
          status: 400, 
          headers: { 'Content-Type': 'application/json', ...corsHeaders } 
        }
      );
    }

    // Generate unique booking ID
    const bookingId = `BK${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

    // Insert booking into database
    const { data, error } = await supabase
      .from('bookings')
      .insert({
        booking_id: bookingId,
        full_name: bookingData.fullName,
        email: bookingData.email,
        phone: bookingData.phone,
        destination: bookingData.destination,
        start_date: bookingData.startDate,
        end_date: bookingData.endDate,
        number_of_travelers: bookingData.numberOfTravelers,
        special_requirements: bookingData.specialRequirements || null,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to create booking' }),
        { 
          status: 500, 
          headers: { 'Content-Type': 'application/json', ...corsHeaders } 
        }
      );
    }

    console.log('Booking created successfully:', data);

    return new Response(
      JSON.stringify({ 
        success: true, 
        bookingId: bookingId,
        message: 'Booking created successfully' 
      }),
      { 
        status: 200, 
        headers: { 'Content-Type': 'application/json', ...corsHeaders } 
      }
    );

  } catch (error) {
    console.error('Error in book-trip function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { 
        status: 500, 
        headers: { 'Content-Type': 'application/json', ...corsHeaders } 
      }
    );
  }
};

serve(handler);