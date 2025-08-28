import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { CarManagement } from './CarManagement';
import { CustomerQuotations } from './CustomerQuotations';
import { 
  Calendar,
  Car,
  FileText,
  Clock,
  Bell,
  LogOut,
  CheckCircle,
  AlertTriangle,
  Star,
  Receipt,
  History,
  Phone,
  MessageSquare,
  MapPin,
  CreditCard,
  Settings,
  Award,
  Smartphone,
  Edit3
} from 'lucide-react';

interface CustomerDashboardProps {
  onLogout: () => void;
}

type Page = 'dashboard' | 'quotations' | 'car-management';

export function CustomerDashboard({ onLogout }: CustomerDashboardProps) {
  const [activeNotifications] = useState(3);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  
  // Mock customer data
  const [customerData, setCustomerData] = useState({
    name: 'John Smith',
    phone: '+64 21 123 4567',
    email: 'john.smith@email.com',
    cars: [
      { 
        id: 1, 
        rego: 'ABC123', 
        make: 'Toyota', 
        model: 'Camry', 
        year: 2020,
        wofExpiry: '2024-03-15',
        regoExpiry: '2024-06-20',
        lastService: '2024-01-15'
      },
      { 
        id: 2, 
        rego: 'XYZ789', 
        make: 'Honda', 
        model: 'Civic', 
        year: 2018,
        wofExpiry: '2024-05-10',
        regoExpiry: '2024-08-15',
        lastService: '2023-12-05'
      }
    ],
    upcomingBookings: [
      {
        id: 1,
        service: 'WOF Inspection',
        date: '2024-02-28',
        time: '10:00 AM',
        car: 'ABC123 - Toyota Camry',
        status: 'confirmed'
      },
      {
        id: 2,
        service: 'Full Service',
        date: '2024-03-05',
        time: '2:00 PM',
        car: 'XYZ789 - Honda Civic',
        status: 'pending'
      }
    ],
    recentServices: [
      {
        id: 1,
        service: 'Oil Change',
        date: '2024-01-15',
        car: 'ABC123',
        amount: '$89',
        status: 'completed'
      },
      {
        id: 2,
        service: 'Brake Check',
        date: '2023-12-05',
        car: 'XYZ789',
        amount: '$120',
        status: 'completed'
      }
    ]
  });

  const handleCarsUpdate = (updatedCars: any[]) => {
    setCustomerData(prev => ({
      ...prev,
      cars: updatedCars
    }));
  };

  const quickActions = [
    { 
      icon: Calendar, 
      label: 'Book Service', 
      description: 'Schedule new appointment',
      color: 'gradient-primary',
      action: () => alert('Booking form coming soon!')
    },
    { 
      icon: FileText, 
      label: 'Quotations', 
      description: 'View your quotes',
      color: 'gradient-success',
      action: () => setCurrentPage('quotations')
    },
    { 
      icon: History, 
      label: 'Service History', 
      description: 'Track all services',
      color: 'gradient-warning',
      action: () => alert('Service history coming soon!')
    },
    { 
      icon: Phone, 
      label: 'Contact Us', 
      description: 'Get in touch',
      color: 'gradient-secondary',
      action: () => alert('Contact options coming soon!')
    }
  ];

  const getExpiryStatus = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 3600 * 24));
    
    if (daysUntilExpiry < 0) return { status: 'expired', color: 'text-red-600', bg: 'bg-red-50' };
    if (daysUntilExpiry <= 30) return { status: 'warning', color: 'text-orange-600', bg: 'bg-orange-50' };
    return { status: 'good', color: 'text-green-600', bg: 'bg-green-50' };
  };

  // Handle different pages
  if (currentPage === 'quotations') {
    return <CustomerQuotations onBack={() => setCurrentPage('dashboard')} />;
  }

  if (currentPage === 'car-management') {
    return (
      <CarManagement 
        onBack={() => setCurrentPage('dashboard')} 
        cars={customerData.cars}
        onCarsUpdate={handleCarsUpdate}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 animate-fade-in">
      {/* Header */}
      <div className="glassmorphism sticky top-0 z-50 border-b border-white/20">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Avatar className="h-12 w-12 border-2 border-white/30">
                <AvatarFallback className="gradient-primary text-white font-semibold">
                  {customerData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h1 className="font-semibold">Welcome back, {customerData.name.split(' ')[0]}!</h1>
              <p className="text-sm text-muted-foreground">Your cars are in good hands</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Button 
                variant="ghost" 
                size="lg" 
                className="hover:bg-white/20 transition-all duration-200"
              >
                <Bell className="h-6 w-6" />
              </Button>
              {activeNotifications > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">{activeNotifications}</span>
                </div>
              )}
            </div>
            <Button 
              variant="ghost" 
              size="lg" 
              onClick={onLogout}
              className="hover:bg-white/20 transition-all duration-200"
            >
              <LogOut className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Quick Actions */}
        <div className="animate-slide-up">
          <h2 className="font-semibold text-lg mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Card 
                  key={index}
                  className="cursor-pointer hover-lift border-0 animate-bounce-in group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={action.action}
                >
                  <CardContent className="p-4 text-center space-y-3">
                    <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mx-auto shadow-medium group-hover:animate-wiggle`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">{action.label}</h3>
                      <p className="text-xs text-muted-foreground">{action.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Your Cars */}
        <Card className="shadow-medium border-0 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                  <Car className="h-4 w-4 text-white" />
                </div>
                <span>Your Cars</span>
              </div>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => setCurrentPage('car-management')}
                className="hover:bg-blue-50"
              >
                <Edit3 className="h-4 w-4 mr-1" />
                Manage
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {customerData.cars.map((car) => {
              const wofStatus = getExpiryStatus(car.wofExpiry);
              const regoStatus = getExpiryStatus(car.regoExpiry);
              
              return (
                <div key={car.id} className="p-4 bg-white rounded-lg shadow-soft border">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-medium">{car.rego}</h4>
                      <p className="text-sm text-muted-foreground">{car.year} {car.make} {car.model}</p>
                    </div>
                    <Button size="sm" variant="outline">View Details</Button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className={`p-2 rounded-lg ${wofStatus.bg}`}>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className={`h-4 w-4 ${wofStatus.color}`} />
                        <span className="text-xs font-medium">WOF</span>
                      </div>
                      <p className={`text-xs ${wofStatus.color}`}>{car.wofExpiry}</p>
                    </div>
                    
                    <div className={`p-2 rounded-lg ${regoStatus.bg}`}>
                      <div className="flex items-center space-x-2">
                        <Car className={`h-4 w-4 ${regoStatus.color}`} />
                        <span className="text-xs font-medium">Rego</span>
                      </div>
                      <p className={`text-xs ${regoStatus.color}`}>{car.regoExpiry}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Upcoming Bookings */}
        <Card className="shadow-medium border-0 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-success rounded-lg flex items-center justify-center">
                <Calendar className="h-4 w-4 text-white" />
              </div>
              <span>Upcoming Bookings</span>
              <Badge variant="secondary">{customerData.upcomingBookings.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {customerData.upcomingBookings.length > 0 ? (
              customerData.upcomingBookings.map((booking) => (
                <div key={booking.id} className="p-4 bg-white rounded-lg shadow-soft border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{booking.service}</h4>
                    <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                      {booking.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{booking.date} at {booking.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Car className="h-4 w-4" />
                      <span>{booking.car}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button size="sm" variant="outline">Reschedule</Button>
                    <Button size="sm" variant="outline">Cancel</Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No upcoming bookings</p>
                <Button className="mt-3" size="sm">Book Service</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Services */}
        <Card className="shadow-medium border-0 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-warning rounded-lg flex items-center justify-center">
                <History className="h-4 w-4 text-white" />
              </div>
              <span>Recent Services</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {customerData.recentServices.map((service) => (
              <div key={service.id} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-soft border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{service.service}</h4>
                    <p className="text-xs text-muted-foreground">{service.date} • {service.car}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">{service.amount}</p>
                  <Button size="sm" variant="ghost" className="h-6 text-xs">
                    Receipt
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Loyalty Program */}
        <Card className="shadow-medium border-0 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">Loyalty Points</h4>
                <p className="text-sm text-muted-foreground">You have 480 points</p>
                <Progress value={48} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">520 more points for next reward!</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}