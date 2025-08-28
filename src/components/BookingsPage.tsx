import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ArrowLeft, 
  Calendar,
  Car,
  Clock,
  Play,
  Pause,
  CheckCircle,
  Upload,
  Camera,
  User,
  Phone,
  Mail,
  List,
  CalendarDays,
  History,
  Future,
  Plus,
  Timer,
  Image
} from 'lucide-react';

interface BookingsPageProps {
  onBack: () => void;
}

interface Booking {
  id: string;
  time: string;
  date: string;
  customer: string;
  phone: string;
  email: string;
  carRego: string;
  carMake: string;
  service: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'finished' | 'ready-pickup' | 'waiting-parts';
  mechanic?: string;
  startTime?: string;
  endTime?: string;
  duration?: number;
  photos?: string[];
}

export function BookingsPage({ onBack }: BookingsPageProps) {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [timeFilter, setTimeFilter] = useState<'today' | 'future' | 'past'>('today');
  const [activeTimer, setActiveTimer] = useState<string | null>(null);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);

  const mechanics = [
    { id: 'mech1', name: 'John Smith' },
    { id: 'mech2', name: 'Mike Johnson' },
    { id: 'mech3', name: 'Sarah Williams' },
  ];

  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'book1',
      time: '10:00 AM',
      date: '2024-01-25',
      customer: 'John Smith',
      phone: '+64 21 123 4567',
      email: 'john@email.com',
      carRego: 'ABC123',
      carMake: 'Toyota Camry 2019',
      service: 'Full Service',
      status: 'confirmed',
      mechanic: 'mech1'
    },
    {
      id: 'book2',
      time: '02:00 PM',
      date: '2024-01-25',
      customer: 'Sarah Jones',
      phone: '+64 21 234 5678',
      email: 'sarah@email.com',
      carRego: 'XYZ789',
      carMake: 'Honda Civic 2020',
      service: 'WOF Inspection',
      status: 'in-progress',
      mechanic: 'mech2',
      startTime: '14:00',
      photos: ['progress1.jpg']
    },
    {
      id: 'book3',
      time: '11:30 AM',
      date: '2024-01-24',
      customer: 'Mike Wilson',
      phone: '+64 21 345 6789',
      email: 'mike@email.com',
      carRego: 'DEF456',
      carMake: 'Ford Focus 2018',
      service: 'Brake Service',
      status: 'finished',
      mechanic: 'mech1',
      startTime: '11:30',
      endTime: '13:15',
      duration: 105
    }
  ]);

  const statusOptions = [
    { value: 'pending', label: 'Pending', color: 'bg-gray-500' },
    { value: 'confirmed', label: 'Confirmed', color: 'bg-blue-500' },
    { value: 'in-progress', label: 'Work in Progress', color: 'bg-orange-500' },
    { value: 'finished', label: 'Finished Work', color: 'bg-green-500' },
    { value: 'ready-pickup', label: 'Ready for Pickup', color: 'bg-purple-500' },
    { value: 'waiting-parts', label: 'Waiting for Parts', color: 'bg-red-500' },
  ];

  const updateBookingStatus = (bookingId: string, newStatus: string) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, status: newStatus as any }
        : booking
    ));
  };

  const updateBookingMechanic = (bookingId: string, mechanicId: string) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, mechanic: mechanicId }
        : booking
    ));
  };

  const startJob = (bookingId: string) => {
    const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, status: 'in-progress', startTime: now }
        : booking
    ));
    setActiveTimer(bookingId);
    setTimerSeconds(0);
  };

  const finishJob = (bookingId: string) => {
    const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { 
            ...booking, 
            status: 'finished', 
            endTime: now,
            duration: timerSeconds / 60
          }
        : booking
    ));
    setActiveTimer(null);
    setTimerSeconds(0);
  };

  const uploadPhoto = (bookingId: string, file: File) => {
    // In a real app, this would upload to server
    const photoName = `${bookingId}_${Date.now()}.jpg`;
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { 
            ...booking, 
            photos: [...(booking.photos || []), photoName]
          }
        : booking
    ));
  };

  const filteredBookings = bookings.filter(booking => {
    const bookingDate = new Date(booking.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    switch (timeFilter) {
      case 'today':
        return bookingDate.toDateString() === today.toDateString();
      case 'future':
        return bookingDate > today;
      case 'past':
        return bookingDate < today;
      default:
        return true;
    }
  });

  const getStatusColor = (status: string) => {
    return statusOptions.find(opt => opt.value === status)?.color || 'bg-gray-500';
  };

  const getMechanicName = (mechanicId?: string) => {
    return mechanics.find(mech => mech.id === mechanicId)?.name || 'Unassigned';
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Timer effect would go here in a real app
  // useEffect(() => {
  //   if (activeTimer) {
  //     const interval = setInterval(() => {
  //       setTimerSeconds(prev => prev + 1);
  //     }, 1000);
  //     return () => clearInterval(interval);
  //   }
  // }, [activeTimer]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" onClick={onBack} className="mr-3">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold">Bookings Management</h1>
              <p className="text-sm text-muted-foreground">Manage all your service bookings</p>
            </div>
          </div>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Booking
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* View Controls */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <Tabs value={timeFilter} onValueChange={(value) => setTimeFilter(value as any)}>
                <TabsList>
                  <TabsTrigger value="today">Today</TabsTrigger>
                  <TabsTrigger value="future">Future</TabsTrigger>
                  <TabsTrigger value="past">Past</TabsTrigger>
                </TabsList>
              </Tabs>
              
              <div className="flex space-x-2">
                <Button 
                  variant={viewMode === 'list' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4 mr-2" />
                  List
                </Button>
                <Button 
                  variant={viewMode === 'calendar' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setViewMode('calendar')}
                >
                  <CalendarDays className="h-4 w-4 mr-2" />
                  Calendar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings List */}
        {viewMode === 'list' && (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {/* Booking Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Car className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{booking.customer}</h4>
                          <p className="text-sm text-muted-foreground">
                            {booking.carRego} • {booking.carMake}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {booking.phone} • {booking.email}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{booking.time}</div>
                        <p className="text-xs text-muted-foreground">{booking.date}</p>
                        <Badge className={`${getStatusColor(booking.status)} text-white mt-1`}>
                          {statusOptions.find(opt => opt.value === booking.status)?.label}
                        </Badge>
                      </div>
                    </div>

                    {/* Service Details */}
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm font-medium">{booking.service}</p>
                      <p className="text-xs text-muted-foreground">
                        Mechanic: {getMechanicName(booking.mechanic)}
                      </p>
                      {booking.duration && (
                        <p className="text-xs text-muted-foreground">
                          Duration: {Math.round(booking.duration)} minutes
                        </p>
                      )}
                    </div>

                    {/* Controls */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs">Status</Label>
                        <Select 
                          value={booking.status} 
                          onValueChange={(value) => updateBookingStatus(booking.id, value)}
                        >
                          <SelectTrigger className="h-8">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {statusOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-xs">Mechanic</Label>
                        <Select 
                          value={booking.mechanic || ''} 
                          onValueChange={(value) => updateBookingMechanic(booking.id, value)}
                        >
                          <SelectTrigger className="h-8">
                            <SelectValue placeholder="Assign mechanic" />
                          </SelectTrigger>
                          <SelectContent>
                            {mechanics.map((mechanic) => (
                              <SelectItem key={mechanic.id} value={mechanic.id}>
                                {mechanic.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Job Timer and Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {booking.status === 'confirmed' && (
                          <Button 
                            size="sm" 
                            onClick={() => startJob(booking.id)}
                          >
                            <Play className="h-4 w-4 mr-1" />
                            Start Job
                          </Button>
                        )}
                        
                        {booking.status === 'in-progress' && (
                          <>
                            {activeTimer === booking.id && (
                              <div className="flex items-center space-x-2">
                                <Timer className="h-4 w-4" />
                                <span className="font-mono text-sm">
                                  {formatDuration(timerSeconds)}
                                </span>
                              </div>
                            )}
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => finishJob(booking.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Finish Job
                            </Button>
                          </>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {/* Photo Upload */}
                        <label htmlFor={`photo-${booking.id}`}>
                          <Button size="sm" variant="outline" className="cursor-pointer">
                            <Camera className="h-4 w-4 mr-1" />
                            Photo
                          </Button>
                        </label>
                        <input
                          id={`photo-${booking.id}`}
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) uploadPhoto(booking.id, file);
                          }}
                          className="hidden"
                        />
                        
                        {booking.photos && booking.photos.length > 0 && (
                          <Badge variant="secondary">
                            <Image className="h-3 w-3 mr-1" />
                            {booking.photos.length}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Photos Preview */}
                    {booking.photos && booking.photos.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-xs">Progress Photos</Label>
                        <div className="flex space-x-2 overflow-x-auto">
                          {booking.photos.map((photo, index) => (
                            <div key={index} className="flex-shrink-0 w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                              <Image className="h-6 w-6 text-gray-400" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Calendar View */}
        {viewMode === 'calendar' && (
          <Card>
            <CardHeader>
              <CardTitle>Calendar View</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <CalendarDays className="h-12 w-12 mx-auto mb-4" />
                <p>Calendar view coming soon!</p>
                <p className="text-sm">This will show bookings in a monthly calendar format.</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}