import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { UserRound, Shield, Hammer, Wrench, CheckCircle, Lock, Zap, Settings } from 'lucide-react';

interface LoginPageProps {
  onLogin: (userType: 'customer' | 'manager') => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [loginType, setLoginType] = useState<'customer' | 'manager'>('customer');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation for prototype
    if (email && password) {
      onLogin(loginType);
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send a reset email
    alert(`Password reset link sent to ${resetEmail}`);
    setShowForgotPassword(false);
    setResetEmail('');
  };

  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto flex items-center justify-center">
              <span className="text-white text-2xl">🔑</span>
            </div>
            <CardTitle className="text-2xl">Reset Password</CardTitle>
            <p className="text-muted-foreground">Enter your email to receive a reset link</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resetEmail">Email Address</Label>
                <Input
                  id="resetEmail"
                  type="email"
                  placeholder="Enter your email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Send Reset Link
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                className="w-full"
                onClick={() => setShowForgotPassword(false)}
              >
                Back to Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      {/* Floating background elements for visual appeal */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <Card className="w-full max-w-md relative z-10 shadow-large border-0 glassmorphism animate-bounce-in">
        <CardHeader className="text-center space-y-4 pb-2">
          <div className="relative">
            <div className="w-20 h-20 gradient-primary rounded-2xl mx-auto flex items-center justify-center shadow-medium relative">
              {/* Multiple trade icons arranged in the container */}
              <Hammer className="h-5 w-5 text-white absolute top-2 left-2" />
              <Wrench className="h-5 w-5 text-white absolute top-2 right-2" />
              <Settings className="h-5 w-5 text-white absolute bottom-2 left-2" />
              <Zap className="h-5 w-5 text-white absolute bottom-2 right-2" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-medium">
              <CheckCircle className="h-4 w-4 text-white" />
            </div>
          </div>
          <div>
            {/* Blue decorative line above the title */}
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-2"></div>
            <CardTitle className="text-2xl gradient-primary bg-clip-text text-transparent">
              TradePro Manager
            </CardTitle>
            <p className="text-muted-foreground">Your trusted service management partner</p>
          </div>
          
          {/* Customer benefits showcase */}
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="text-center p-2 bg-green-50 rounded-lg">
              <CheckCircle className="h-4 w-4 text-green-600 mx-auto mb-1" />
              <span className="text-xs text-green-700">Reliable</span>
            </div>
            <div className="text-center p-2 bg-blue-50 rounded-lg">
              <Lock className="h-4 w-4 text-blue-600 mx-auto mb-1" />
              <span className="text-xs text-blue-700">Secure</span>
            </div>
            <div className="text-center p-2 bg-purple-50 rounded-lg">
              <Wrench className="h-4 w-4 text-purple-600 mx-auto mb-1" />
              <span className="text-xs text-purple-700">Expert</span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <Tabs value={loginType} onValueChange={(value) => setLoginType(value as 'customer' | 'manager')} className="mb-6">
            <TabsList className="grid w-full grid-cols-2 bg-slate-100/50">
              <TabsTrigger value="customer" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <UserRound className="h-4 w-4 mr-2" />
                Customer
              </TabsTrigger>
              <TabsTrigger value="manager" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Shield className="h-4 w-4 mr-2" />
                Manager
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">
                {loginType === 'customer' ? 'Phone or Email' : 'Manager Email'}
              </Label>
              <Input
                id="email"
                type={loginType === 'customer' ? 'text' : 'email'}
                placeholder={loginType === 'customer' ? 'Enter phone or email' : 'Enter manager email'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/80 border-white/20 focus:bg-white transition-all duration-200"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-white/80 border-white/20 focus:bg-white transition-all duration-200"
              />
            </div>
            
            {loginType === 'customer' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
                <p className="text-blue-800 font-medium mb-1">🎉 Customer Benefits:</p>
                <ul className="text-blue-700 text-xs space-y-1">
                  <li>• Track your service bookings in real-time</li>
                  <li>• Receive important service reminders</li>
                  <li>• View service history & receipts</li>
                </ul>
              </div>
            )}
            
            <Button 
              type="submit" 
              className="w-full mt-6 gradient-primary hover:shadow-medium transition-all duration-200 hover:scale-105"
            >
              {loginType === 'customer' ? '🚀 Access My Account' : '🔒 Manager Login'}
            </Button>
          </form>
          
          <div className="mt-6 text-center space-y-2">
            <Button 
              variant="link" 
              onClick={() => setShowForgotPassword(true)}
              className="text-sm"
            >
              Forgot your password?
            </Button>
            
            {loginType === 'customer' && (
              <div className="text-xs text-muted-foreground">
                Don't have an account? Contact us to get started!
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}