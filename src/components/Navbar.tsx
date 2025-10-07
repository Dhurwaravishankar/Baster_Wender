import { useState } from "react";
import { Menu, X, Globe, User, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<'hi' | 'en'>('hi');
  const location = useLocation();
  const { user, profile, signOut } = useAuth();

  const getInitials = (name?: string) => {
    if (!name) return 'U'
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  const handleSignOut = async () => {
    await signOut();
  };

  const navItems = [
    { label: language === 'hi' ? 'होम' : 'Home', href: '/' },
    { label: language === 'hi' ? 'अन्वेषण' : 'Explore', href: '/explore' },
    { label: language === 'hi' ? 'यात्रा योजना' : 'Plan Trip', href: '/plan-trip' },
    { label: language === 'hi' ? 'त्योहार' : 'Festivals', href: '/festivals' },
    { label: language === 'hi' ? 'गैलरी' : 'Gallery', href: '/gallery' },
    { label: language === 'hi' ? 'परिवहन' : 'Transport', href: '/transport' },
    { label: language === 'hi' ? 'सहायता' : 'Help', href: '/help' },
    { label: language === 'hi' ? 'संपर्क' : 'Contact', href: '/contact' }
  ];

  return (
    <nav className="bg-card/95 backdrop-blur-md shadow-md sticky top-0 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="touch-manipulation">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition-opacity">
                Chलगुंबे बस्तर
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-6 lg:ml-10 flex items-baseline space-x-2 lg:space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-2 lg:px-3 py-2 rounded-md text-xs lg:text-sm font-medium transition-colors duration-200 touch-manipulation ${
                    location.pathname === item.href 
                      ? 'text-accent bg-accent/10' 
                      : 'text-foreground hover:text-accent'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Language Toggle & Auth Section */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
              className="flex items-center space-x-1 text-xs sm:text-sm min-h-[40px] touch-manipulation"
            >
              <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{language === 'hi' ? 'English' : 'हिंदी'}</span>
              <span className="sm:hidden">{language === 'hi' ? 'EN' : 'हिं'}</span>
            </Button>

            {/* Auth Section */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full touch-manipulation">
                    <Avatar className="h-9 w-9 sm:h-10 sm:w-10">
                      <AvatarImage src={profile?.profile_picture} alt={profile?.full_name} />
                      <AvatarFallback className="text-xs sm:text-sm">
                        {getInitials(profile?.full_name)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="text-sm font-medium">{profile?.full_name}</p>
                      <p className="w-[200px] truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="flex items-center gap-2 cursor-pointer text-sm touch-manipulation">
                      <User className="h-4 w-4" />
                      View Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/edit-profile" className="flex items-center gap-2 cursor-pointer text-sm touch-manipulation">
                      <Settings className="h-4 w-4" />
                      Edit Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="flex items-center gap-2 cursor-pointer text-sm touch-manipulation">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Button asChild variant="ghost" className="text-sm touch-manipulation">
                  <Link to="/signin">Sign In</Link>
                </Button>
                <Button asChild className="text-sm touch-manipulation">
                  <Link to="/signup">Sign Up</Link>
                </Button>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label="Toggle navigation menu"
                className="min-h-[44px] min-w-[44px] touch-manipulation"
              >
                {isOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`block px-4 py-3 rounded-md text-base font-medium transition-colors duration-200 touch-manipulation min-h-[44px] flex items-center ${
                  location.pathname === item.href 
                    ? 'text-accent bg-accent/10' 
                    : 'text-foreground hover:text-accent active:bg-accent/5'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Mobile Auth Section */}
            <div className="pt-4 border-t border-border mt-2">
              {user ? (
                <div className="space-y-1">
                  <div className="flex items-center gap-3 px-4 py-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={profile?.profile_picture} alt={profile?.full_name} />
                      <AvatarFallback className="text-sm">
                        {getInitials(profile?.full_name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground text-sm truncate">{profile?.full_name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                  </div>
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent/5 active:bg-accent/10 rounded-md transition-colors min-h-[44px] touch-manipulation"
                    onClick={() => setIsOpen(false)}
                  >
                    <User className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">View Profile</span>
                  </Link>
                  <Link
                    to="/edit-profile"
                    className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent/5 active:bg-accent/10 rounded-md transition-colors min-h-[44px] touch-manipulation"
                    onClick={() => setIsOpen(false)}
                  >
                    <Settings className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">Edit Profile</span>
                  </Link>
                  <button
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent/5 active:bg-accent/10 rounded-md transition-colors w-full text-left min-h-[44px] touch-manipulation"
                  >
                    <LogOut className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    to="/signin"
                    className="block w-full px-4 py-3 text-center text-muted-foreground hover:text-foreground hover:bg-accent/5 active:bg-accent/10 rounded-md transition-colors min-h-[44px] flex items-center justify-center touch-manipulation"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-sm font-medium">Sign In</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="block w-full px-4 py-3 text-center bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary/90 rounded-md transition-colors min-h-[44px] flex items-center justify-center touch-manipulation"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-sm font-medium">Sign Up</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;