import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Traveloop';
  
  // App State Navigation
  activeTab = 'login'; 
  showPassword = false;
  loginMode: 'password' | 'otp' = 'password';

  // Login Credentials
  loginCreds = {
    username: '',
    password: '',
    otp: '',
    method: 'email'
  };

  // User Data Mock
  user = {
    firstName: '',
    lastName: '',
    phoneCode: '+1',
    phone: '',
    email: '',
    city: '',
    country: '',
    countryCode: '',
    password: '',
    confirmPassword: '',
    profilePic: 'https://ui-avatars.com/api/?name=Guest&background=0D8ABC&color=fff',
    profilePicPreview: ''
  };

  countries: any[] = [];
  cities: string[] = [];
  isLoadingCities = false;

  // Mock Trips
  ongoingTrips = [
    { id: 1, name: 'Euro Trip 2024', destination: 'Europe', start: 'Oct 1', end: 'Oct 15', status: 'Ongoing', img: 'https://picsum.photos/seed/europe/600/400' }
  ];
  incomingTrips = [
    { id: 2, name: 'Tokyo Getaway', destination: 'Japan', start: 'Dec 5', end: 'Dec 15', status: 'Upcoming', img: 'https://picsum.photos/seed/tokyo/600/400' }
  ];
  completedTrips = [
    { id: 3, name: 'Bali Retreat', destination: 'Indonesia', start: 'Jan 10', end: 'Jan 20', status: 'Completed', img: 'https://picsum.photos/seed/bali/600/400' }
  ];

  topRegions = [
    { name: 'Swiss Alps', img: 'https://picsum.photos/seed/swiss/600/400' },
    { name: 'Maldives', img: 'https://picsum.photos/seed/maldives/600/400' },
    { name: 'New York City', img: 'https://picsum.photos/seed/nyc/600/400' }
  ];

  itineraryDays = [
    { day: 1, date: '2024-12-05', activities: [{ time: '10:00 AM', name: 'Arrival & Check-in', cost: 0 }] }
  ];

  // Dynamic Activity Suggestions
  allActivities = [
    { title: 'Paragliding Adventure', cost: 150, location: 'Interlaken, Switzerland', duration: '2 hours', description: 'Soar over the stunning Swiss Alps and experience breathtaking views.', img: 'https://picsum.photos/seed/paragliding/600/400' },
    { title: 'Local Food Tour', cost: 45, location: 'Rome, Italy', duration: '3 hours', description: 'Taste authentic local cuisines and explore hidden culinary gems.', img: 'https://picsum.photos/seed/food/600/400' },
    { title: 'Scuba Diving', cost: 120, location: 'Great Barrier Reef, Australia', duration: '4 hours', description: 'Dive into the world\'s largest coral reef system with expert guides.', img: 'https://picsum.photos/seed/scuba/600/400' },
    { title: 'Hot Air Ballooning', cost: 200, location: 'Cappadocia, Turkey', duration: '1.5 hours', description: 'Float above the unique fairy chimneys at sunrise.', img: 'https://picsum.photos/seed/balloon/600/400' },
    { title: 'Mountain Hiking', cost: 30, location: 'Patagonia, Chile', duration: '6 hours', description: 'Trek through some of the most dramatic mountain landscapes.', img: 'https://picsum.photos/seed/hike/600/400' },
    { title: 'City Bike Tour', cost: 25, location: 'Amsterdam, Netherlands', duration: '2 hours', description: 'Explore the city of bikes like a local via its famous canals.', img: 'https://picsum.photos/seed/bike/600/400' },
    { title: 'Museum Pass', cost: 40, location: 'Paris, France', duration: 'Full Day', description: 'Skip the line access to the Louvre, Musee d\'Orsay, and more.', img: 'https://picsum.photos/seed/museum/600/400' },
    { title: 'Surfing Lessons', cost: 80, location: 'Bali, Indonesia', duration: '2.5 hours', description: 'Catch your first wave with professional instructors.', img: 'https://picsum.photos/seed/surf/600/400' },
    { title: 'Wine Tasting', cost: 65, location: 'Napa Valley, USA', duration: '3 hours', description: 'Sample world-class wines at boutique vineyards.', img: 'https://picsum.photos/seed/wine/600/400' },
    { title: 'Helicopter Tour', cost: 300, location: 'New York City, USA', duration: '30 mins', description: 'Get a bird\'s eye view of the iconic Manhattan skyline.', img: 'https://picsum.photos/seed/heli/600/400' }
  ];
  
  suggestedActivities: any[] = [];
  searchResultActivities: any[] = [];
  selectedActivity: any = null;
  searchQuery: string = '';
  isEditingProfile: boolean = false;
  showMoreMenu: boolean = false;
  showTripMenu: boolean = false;

  // Community State
  communityPosts = [
    { id: 1, author: 'Jane Doe', avatar: 'https://ui-avatars.com/api/?name=Jane&background=FF6B6B&color=fff', location: 'Paris, France', activity: 'Museum Pass', content: 'Loved my trip to Paris! The Louvre was completely empty in the early morning.', rating: 5, date: '2023-10-12', likes: 24 },
    { id: 2, author: 'Mark Smith', avatar: 'https://ui-avatars.com/api/?name=Mark&background=4ECDC4&color=fff', location: 'Interlaken, Switzerland', activity: 'Paragliding Adventure', content: 'Absolutely breathtaking views! A bit expensive but worth every penny.', rating: 4, date: '2023-09-05', likes: 15 },
    { id: 3, author: 'Sara Lee', avatar: 'https://ui-avatars.com/api/?name=Sara&background=45B7D1&color=fff', location: 'Rome, Italy', activity: 'Local Food Tour', content: 'Best pasta I have ever had. Our guide was incredibly knowledgeable about the local history too.', rating: 5, date: '2023-11-20', likes: 42 },
    { id: 4, author: 'Alex Chen', avatar: 'https://ui-avatars.com/api/?name=Alex&background=96CEB4&color=fff', location: 'Bali, Indonesia', activity: 'Surfing Lessons', content: 'Great waves, but the beach was a little crowded. The instructor was very patient.', rating: 4, date: '2023-08-15', likes: 8 },
    { id: 5, author: 'Emily Davis', avatar: 'https://ui-avatars.com/api/?name=Emily&background=FFEEAD&color=333', location: 'Cappadocia, Turkey', activity: 'Hot Air Ballooning', content: 'A magical experience at sunrise. Book early because it sells out fast!', rating: 5, date: '2023-07-22', likes: 112 }
  ];
  filteredCommunityPosts = [...this.communityPosts];
  communitySearchQuery = '';
  communitySortBy = 'recent';
  communityFilterBy = 'All';

  newPost = { location: '', activity: '', content: '', rating: 5 };
  showNewPostModal = false;

  // Packing List State
  packingItems: any[] = [
    { id: 1, name: 'Passport & Visa', category: 'Documents', checked: false, dateAdded: '2023-12-01' },
    { id: 2, name: 'Travel Insurance', category: 'Documents', checked: true, dateAdded: '2023-12-02' },
    { id: 3, name: 'Toothbrush', category: 'Toiletries', checked: false, dateAdded: '2023-12-03' },
    { id: 4, name: 'Phone Charger', category: 'Electronics', checked: false, dateAdded: '2023-12-04' },
    { id: 5, name: 'Hiking Boots', category: 'Clothing', checked: true, dateAdded: '2023-12-05' }
  ];
  filteredPackingItems: any[] = [];
  packingSearchQuery = '';
  packingFilterBy = 'All'; 
  packingSortBy = 'date'; 

  showNewPackingItemModal = false;
  newPackingItem = { name: '', category: 'Clothing' };

  // Journal Notes State
  journalNotes = [
    { id: 1, title: 'Hotel Check-in', content: 'Check-in is at 3:00 PM at the Grand Plaza. Confirmation #12345.', category: 'Accommodation', day: 'Day 1', location: 'Paris', dateAdded: '2023-10-10' },
    { id: 2, title: 'Train Tickets', content: 'Eurostar leaves at 9:00 AM from St. Pancras. Bring printed tickets.', category: 'Transit', day: 'Day 1', location: 'London', dateAdded: '2023-10-09' },
    { id: 3, title: 'Dinner Reservations', content: 'Reserved table at Le Jules Verne for 8:00 PM.', category: 'Food', day: 'Day 2', location: 'Paris', dateAdded: '2023-10-11' },
    { id: 4, title: 'Daily Expenses', content: 'Spent $45 on lunch and $12 on metro tickets.', category: 'Expenses', day: 'Day 2', location: 'Paris', dateAdded: '2023-10-11' }
  ];
  filteredJournalNotes: any[] = [];
  journalSearchQuery = '';
  journalFilterCategory = 'All'; 
  journalFilterDay = 'All'; 
  journalSortBy = 'dateDesc'; 

  showNewNoteModal = false;
  newNote = { title: '', content: '', category: 'General', day: 'Day 1', location: '' };

  // Admin Panel State
  adminUsers = [
    { id: 1, name: 'Jane Doe', email: 'jane@example.com', trips: 4, status: 'Active', lastActive: '2 hours ago' },
    { id: 2, name: 'Mark Smith', email: 'mark@example.com', trips: 2, status: 'Active', lastActive: '1 day ago' },
    { id: 3, name: 'Sara Lee', email: 'sara@example.com', trips: 7, status: 'Banned', lastActive: '1 week ago' },
    { id: 4, name: 'Alex Chen', email: 'alex@example.com', trips: 1, status: 'Active', lastActive: '5 mins ago' }
  ];

  adminPopularCities = [
    { name: 'Paris, France', visits: 124, trend: '+12%' },
    { name: 'Tokyo, Japan', visits: 98, trend: '+5%' },
    { name: 'Rome, Italy', visits: 85, trend: '-2%' },
    { name: 'Bali, Indonesia', visits: 76, trend: '+15%' }
  ];

  adminPopularActivities = [
    { name: 'Museum Pass', bookings: 310, trend: '+8%' },
    { name: 'Local Food Tour', bookings: 245, trend: '+20%' },
    { name: 'Paragliding', bookings: 120, trend: '-5%' },
    { name: 'Surfing Lessons', bookings: 95, trend: '+11%' }
  ];

  adminView = 'analytics';

  // Expenses State
  expenseTrips = [
    { id: 101, name: 'Summer in Paris', status: 'Previous', budget: 2500, spent: 2350, date: '2023-06-15', details: 'A 7-day trip exploring the heart of France. Includes hotel, flights, and food.' },
    { id: 102, name: 'Tokyo Adventure', status: 'Upcoming', budget: 4000, spent: 850, date: '2024-11-05', details: '14-day trip to Japan including Kyoto and Osaka. Flights currently booked.' },
    { id: 103, name: 'Weekend in Rome', status: 'Planned', budget: 1200, spent: 0, date: '2025-02-10', details: 'A short weekend getaway to see the Colosseum and eat pasta.' }
  ];
  filteredExpenseTrips: any[] = [];
  expenseSearchQuery = '';
  expenseFilterStatus = 'All'; 
  expenseSortBy = 'dateDesc';
  selectedExpenseTrip: any = null;
  tripExpenses: any[] = [];

  toggleUserStatus(user: any) {
    user.status = user.status === 'Active' ? 'Banned' : 'Active';
  }
  
  viewUserTrips(user: any) {
    alert(`Viewing ${user.name}'s ${user.trips} trips... (Admin System View)`);
  }

  applyExpenseFilters() {
    let result = [...this.expenseTrips];
    if (this.expenseSearchQuery.trim()) {
      const q = this.expenseSearchQuery.toLowerCase();
      result = result.filter(t => t.name.toLowerCase().includes(q) || t.details.toLowerCase().includes(q));
    }
    if (this.expenseFilterStatus !== 'All') {
      result = result.filter(t => t.status === this.expenseFilterStatus);
    }
    if (this.expenseSortBy === 'dateDesc') {
      result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (this.expenseSortBy === 'budget') {
      result.sort((a, b) => b.budget - a.budget);
    }
    this.filteredExpenseTrips = result;
  }

  selectExpenseTrip(trip: any) {
    this.selectedExpenseTrip = trip;
    if (trip.id === 102) {
        this.tripExpenses = [
            { category: 'Flights', amount: 850, date: '2024-01-10', description: 'JAL Roundtrip Booking' }
        ];
    } else if (trip.id === 103) {
        this.tripExpenses = [];
    } else {
        this.tripExpenses = [
            { category: 'Accommodation', amount: 800, date: '2023-06-01', description: 'Grand Hotel Paris' },
            { category: 'Flights', amount: 650, date: '2023-05-10', description: 'Delta Roundtrip' },
            { category: 'Food', amount: 450, date: '2023-06-16', description: 'Various dining & cafes' },
            { category: 'Activities', amount: 300, date: '2023-06-17', description: 'Museum passes and Louvre' },
            { category: 'Transit', amount: 150, date: '2023-06-18', description: 'Metro and Taxis' }
        ];
    }
  }

  getExpensePercentage(spent: number, budget: number): number {
    if (!budget) return 0;
    let perc = (spent / budget) * 100;
    return perc > 100 ? 100 : perc;
  }

  downloadInvoice() {
    alert('Downloading expenses invoice... (Mock Action)');
  }
  
  exportPDF() {
    alert('Exporting expenses as PDF... (Mock Action)');
  }
  
  markAsPaid() {
    if (this.selectedExpenseTrip) {
      this.selectedExpenseTrip.status = 'Paid';
      alert('Trip expenses marked as paid!');
    }
  }

  ngOnInit() {
    this.fetchCountries();
    
    // Auto login and restore state if token exists
    const token = localStorage.getItem('traveloop_token');
    if (token && token.startsWith('ag-auth-token-')) {
      const userId = parseInt(token.replace('ag-auth-token-', ''));
      const usersDB = JSON.parse(localStorage.getItem('antigravity_users_db') || '[]');
      const validUser = usersDB.find((u: any) => u.id === userId);
      
      if (validUser) {
        this.user.firstName = validUser.first_name;
        this.user.lastName = validUser.last_name;
        this.user.email = validUser.email;
        this.user.city = validUser.city;
        this.user.country = validUser.country;
        this.user.profilePic = validUser.profile_pic || this.user.profilePic;
        this.switchTab('landing', false);
      } else {
        localStorage.removeItem('traveloop_token');
      }
    }

    // Initialize mock lists
    this.filteredPackingItems = [...this.packingItems];
    this.filteredJournalNotes = [...this.journalNotes];
    this.filteredExpenseTrips = [...this.expenseTrips];
    this.filteredBookings = [...this.mockFlights];

    // Dynamic rotation of activities
    this.rotateActivities();
    setInterval(() => {
      this.rotateActivities();
    }, 4000); // Change every 4 seconds
  }

  rotateActivities() {
    const shuffled = [...this.allActivities].sort(() => 0.5 - Math.random());
    this.suggestedActivities = shuffled.slice(0, 2);
    this.searchResultActivities = shuffled.slice(2, 5);
  }

  viewActivityDetails(act: any) {
    this.selectedActivity = act;
  }

  closeActivityModal() {
    this.selectedActivity = null;
  }

  addActivityToTrip(act: any, dayIndex: number = 0) {
    if (this.itineraryDays.length === 0) {
      this.addItineraryDay();
    }
    this.itineraryDays[dayIndex].activities.push({
      time: 'TBD',
      name: act.title,
      cost: act.cost
    });
    alert(`${act.title} has been added to your Itinerary Day ${dayIndex + 1}!`);
    this.closeActivityModal();
    this.switchTab('builder'); // Instantly redirect them to see it
  }

  isAIGenerating = false;
  aiResponse = '';

  executeSearch() {
    if (!this.searchQuery || this.searchQuery.trim() === '') {
      this.aiResponse = '';
      this.rotateActivities();
      this.switchTab('search');
    } else {
      this.isAIGenerating = true;
      this.aiResponse = '';
      this.switchTab('search');
      
      // Simulate AI latency
      setTimeout(() => {
        this.isAIGenerating = false;
        const q = this.searchQuery.toLowerCase().trim();
        this.searchResultActivities = this.allActivities.filter(a => 
          a.title.toLowerCase().includes(q) || 
          a.location.toLowerCase().includes(q) || 
          a.description.toLowerCase().includes(q)
        );
        
        // If nothing matches, just return random for the "AI" to suggest
        if (this.searchResultActivities.length === 0) {
           this.rotateActivities();
           this.searchResultActivities = [...this.suggestedActivities];
        }
        
        this.aiResponse = `Based on your request "${this.searchQuery}", I've analyzed our global database and generated the perfect itinerary suggestions for you. Here are the top activities that match your vibe and budget.`;
      }, 1500);
    }
  }

  isAIAutoFilling = false;
  
  autoFillItinerary() {
    this.isAIAutoFilling = true;
    setTimeout(() => {
      this.isAIAutoFilling = false;
      this.itineraryDays = [
        { day: 1, date: '2024-12-05', activities: [
          { time: '10:00 AM', name: 'Hotel Check-in & Refresh', cost: 0 },
          { time: '12:30 PM', name: 'AI Suggested: Local Culinary Tour', cost: 45 },
          { time: '04:00 PM', name: 'AI Suggested: Museum Fast-Track Entry', cost: 35 }
        ]},
        { day: 2, date: '2024-12-06', activities: [
          { time: '09:00 AM', name: 'AI Suggested: Panoramic Mountain Hike', cost: 20 },
          { time: '02:00 PM', name: 'AI Suggested: Exclusive Spa Retreat', cost: 120 },
          { time: '07:30 PM', name: 'Dinner at Sky Lounge', cost: 85 }
        ]}
      ];
      alert('AI has successfully generated your optimal 2-day itinerary based on weather, budget, and local trends!');
    }, 2000);
  }

  // Bookings / MakeMyTrip Clone State
  bookingCategory = 'Flights';
  bookingSearchFrom = '';
  bookingSearchTo = '';
  bookingDate = '';
  filteredBookings: any[] = [];
  
  mockFlights = [
    { airline: 'Emirates', from: 'JFK', to: 'DXB', time: '10:30 AM - 08:45 AM+1', price: 850, tags: ['Cheapest', 'AI Recommended'] },
    { airline: 'Delta', from: 'LAX', to: 'CDG', time: '02:15 PM - 10:00 AM+1', price: 620, tags: ['Fastest Route'] },
    { airline: 'Qatar Airways', from: 'LHR', to: 'SYD', time: '09:00 PM - 06:30 AM+2', price: 1200, tags: ['Premium Experience'] }
  ];

  mockHotels = [
    { name: 'Grand Plaza Resort', location: 'Paris, France', rating: '4.8', price: 250, tags: ['Breakfast Included', 'AI Top Pick'] },
    { name: 'Tokyo Dome Hotel', location: 'Tokyo, Japan', rating: '4.5', price: 180, tags: ['Near Transit'] },
    { name: 'Oceanview Villas', location: 'Bali, Indonesia', rating: '4.9', price: 320, tags: ['Beachfront', 'Luxury Deal'] }
  ];

  mockCabs = [
    { type: 'Premium SUV', provider: 'Uber Black', price: 45, time: '3 mins away', tags: ['High Comfort'] },
    { type: 'Standard Sedan', provider: 'Lyft', price: 25, time: '1 min away', tags: ['Cheapest', 'AI Pick'] },
    { type: 'Airport Shuttle', provider: 'SuperShuttle', price: 15, time: 'Scheduled', tags: ['Shared'] }
  ];

  switchBookingCategory(cat: string) {
    this.bookingCategory = cat;
    this.executeBookingSearch();
  }

  executeBookingSearch() {
    // Simulated AI filter
    if (this.bookingCategory === 'Flights') {
      this.filteredBookings = [...this.mockFlights];
    } else if (this.bookingCategory === 'Hotels') {
      this.filteredBookings = [...this.mockHotels];
    } else if (this.bookingCategory === 'Cabs') {
      this.filteredBookings = [...this.mockCabs];
    }
  }

  bookDeal(deal: any) {
    alert(`Successfully processed booking for ${deal.airline || deal.name || deal.type} via AI Auto-Pay!`);
  }

  applyCommunityFilters() {
    let result = [...this.communityPosts];

    if (this.communitySearchQuery.trim()) {
      const q = this.communitySearchQuery.toLowerCase();
      result = result.filter(p => 
        p.content.toLowerCase().includes(q) || 
        p.location.toLowerCase().includes(q) || 
        p.activity.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q)
      );
    }

    if (this.communityFilterBy !== 'All') {
      result = result.filter(p => p.location.includes(this.communityFilterBy));
    }

    if (this.communitySortBy === 'recent') {
      result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (this.communitySortBy === 'popular') {
      result.sort((a, b) => b.likes - a.likes);
    } else if (this.communitySortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    this.filteredCommunityPosts = result;
  }

  submitCommunityPost() {
    if (!this.newPost.content || !this.newPost.location) return alert('Please fill in the location and your experience.');
    
    const post = {
      id: Date.now(),
      author: `${this.user.firstName || 'Traveler'} ${this.user.lastName || ''}`.trim(),
      avatar: this.user.profilePic || `https://ui-avatars.com/api/?name=${this.user.firstName || 'T'}`,
      location: this.newPost.location,
      activity: this.newPost.activity || 'General Trip',
      content: this.newPost.content,
      rating: parseInt(this.newPost.rating as any),
      date: new Date().toISOString().split('T')[0],
      likes: 0
    };
    
    this.communityPosts.unshift(post);
    this.applyCommunityFilters();
    this.showNewPostModal = false;
    this.newPost = { location: '', activity: '', content: '', rating: 5 };
  }

  applyPackingFilters() {
    let result = [...this.packingItems];

    if (this.packingSearchQuery.trim()) {
      const q = this.packingSearchQuery.toLowerCase();
      result = result.filter(i => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q));
    }

    if (this.packingFilterBy !== 'All') {
      result = result.filter(i => i.category === this.packingFilterBy);
    }

    if (this.packingSortBy === 'date') {
      result.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
    } else if (this.packingSortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.packingSortBy === 'status') {
      result.sort((a, b) => (a.checked === b.checked) ? 0 : a.checked ? 1 : -1);
    }

    this.filteredPackingItems = result;
  }

  addPackingItem() {
    if (!this.newPackingItem.name) return;
    this.packingItems.unshift({
      id: Date.now(),
      name: this.newPackingItem.name,
      category: this.newPackingItem.category,
      checked: false,
      dateAdded: new Date().toISOString()
    });
    this.applyPackingFilters();
    this.showNewPackingItemModal = false;
    this.newPackingItem = { name: '', category: 'Clothing' };
  }

  resetPackingList() {
    if (confirm('Are you sure you want to uncheck all items?')) {
      this.packingItems.forEach(i => i.checked = false);
      this.applyPackingFilters();
    }
  }

  sharePackingList() {
    alert('A shareable link to your packing list has been securely copied to your clipboard!');
  }

  togglePackingItem(item: any) {
    item.checked = !item.checked;
    this.applyPackingFilters();
  }

  applyJournalFilters() {
    let result = [...this.journalNotes];

    if (this.journalSearchQuery.trim()) {
      const q = this.journalSearchQuery.toLowerCase();
      result = result.filter(n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.location.toLowerCase().includes(q));
    }

    if (this.journalFilterCategory !== 'All') {
      result = result.filter(n => n.category === this.journalFilterCategory);
    }

    if (this.journalFilterDay !== 'All') {
      result = result.filter(n => n.day === this.journalFilterDay);
    }

    if (this.journalSortBy === 'dateDesc') {
      result.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
    } else if (this.journalSortBy === 'dateAsc') {
      result.sort((a, b) => new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime());
    } else if (this.journalSortBy === 'location') {
      result.sort((a, b) => a.location.localeCompare(b.location));
    } else if (this.journalSortBy === 'day') {
      result.sort((a, b) => a.day.localeCompare(b.day));
    }

    this.filteredJournalNotes = result;
  }

  addJournalNote() {
    if (!this.newNote.title || !this.newNote.content) return;
    this.journalNotes.unshift({
      id: Date.now(),
      title: this.newNote.title,
      content: this.newNote.content,
      category: this.newNote.category,
      day: this.newNote.day,
      location: this.newNote.location || 'General',
      dateAdded: new Date().toISOString()
    });
    this.applyJournalFilters();
    this.showNewNoteModal = false;
    this.newNote = { title: '', content: '', category: 'General', day: 'Day 1', location: '' };
  }

  async fetchCountries() {
    try {
      const response = await fetch('https://restcountries.com/v3.1/all?fields=name,cca2,idd');
      const data = await response.json();
      this.countries = data
        .map((c: any) => ({
          name: c.name.common,
          code: c.cca2,
          dialCode: (c.idd && c.idd.root) ? c.idd.root + (c.idd.suffixes ? c.idd.suffixes[0] : '') : ''
        }))
        .filter((c: any) => c.dialCode !== '')
        .sort((a: any, b: any) => a.name.localeCompare(b.name));
    } catch (error) {
      console.error('Failed to load countries', error);
    }
  }

  async onCountryInput(event: any) {
    const selectedName = event.target.value;
    const countryObj = this.countries.find(c => c.name.toLowerCase() === selectedName.toLowerCase());
    
    if (countryObj) {
      this.user.country = countryObj.name;
      this.user.countryCode = countryObj.code;
      this.user.phoneCode = countryObj.dialCode;
      
      this.user.city = ''; 
      this.cities = [];
      
      await this.fetchCities(countryObj.name);
    } else {
      this.user.country = selectedName;
      this.user.countryCode = '';
      this.cities = [];
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async fetchCities(countryName: string) {
    this.isLoadingCities = true;
    try {
      const response = await fetch('https://countriesnow.space/api/v0.1/countries/cities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ country: countryName.toLowerCase() })
      });
      
      const data = await response.json();
      if (!data.error && data.data) {
        this.cities = data.data.sort();
      }
    } catch (error) {
      console.error('Failed to load cities for country', error);
    }
    this.isLoadingCities = false;
  }

  @HostListener('window:popstate', ['$event'])
  onPopState(event: any) {
    if (event.state && event.state.tab) {
      this.activeTab = event.state.tab;
    } else {
      this.activeTab = 'login'; 
    }
  }

  switchTab(tab: string, addToHistory = true) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.activeTab = tab;
    if (addToHistory) {
      window.history.pushState({ tab: tab }, '', '#' + tab);
    }
  }

  onProfilePicSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.user.profilePicPreview = e.target.result;
        this.user.profilePic = e.target.result; 
        
        // Auto-save picture change if logged in
        if (this.user.email) {
          this.saveProfile(false); 
        }
      };
      reader.readAsDataURL(file);
    }
  }

  toggleEditProfile() {
    this.isEditingProfile = !this.isEditingProfile;
  }

  saveProfile(showAlert = true) {
    this.isEditingProfile = false;
    
    const token = localStorage.getItem('traveloop_token');
    let userId = null;
    if (token && token.startsWith('ag-auth-token-')) {
      userId = parseInt(token.replace('ag-auth-token-', ''));
    }

    // Persist changes to Anti-Gravity Local DB
    const usersDB = JSON.parse(localStorage.getItem('antigravity_users_db') || '[]');
    // Try to find by ID first (safe), fallback to email
    const currentUser = usersDB.find((u: any) => u.id === userId || u.email === this.user.email);
    
    if (currentUser) {
      currentUser.first_name = this.user.firstName;
      currentUser.last_name = this.user.lastName;
      currentUser.city = this.user.city;
      currentUser.country = this.user.country;
      currentUser.profile_pic = this.user.profilePic;
      localStorage.setItem('antigravity_users_db', JSON.stringify(usersDB));
      if (showAlert) alert('Profile updated successfully!');
    } else {
      if (showAlert) alert('Error: Could not save profile because user session was lost.');
    }
  }

  async registerUser(event: Event) {
    event.preventDefault();
    
    if (this.user.password !== this.user.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (this.user.phone.length < 5) {
      alert("Please enter a valid phone number.");
      return;
    }
    
    if (!this.user.profilePicPreview) {
      this.user.profilePic = `https://ui-avatars.com/api/?name=${this.user.firstName || 'User'}&background=0D8ABC&color=fff`;
    }

    try {
      const fullPhone = this.user.phoneCode + this.user.phone;
      
      // ANTI-GRAVITY LOCAL AUTHENTICATION SYSTEM
      const usersDB = JSON.parse(localStorage.getItem('antigravity_users_db') || '[]');
      
      const userExists = usersDB.find((u: any) => u.email === this.user.email || u.phone === fullPhone);
      if (userExists) {
        alert("Account with this email or phone already exists!");
        return;
      }

      const newUser = {
        id: Date.now(),
        email: this.user.email,
        password: this.user.password,
        first_name: this.user.firstName,
        last_name: this.user.lastName,
        phone: fullPhone,
        city: this.user.city,
        country: this.user.country,
        profile_pic: this.user.profilePic
      };

      usersDB.push(newUser);
      localStorage.setItem('antigravity_users_db', JSON.stringify(usersDB));
      
      // Auto-login
      localStorage.setItem('traveloop_token', 'ag-auth-token-' + newUser.id);
      
      // Populate memory so profile shows immediately
      this.user.firstName = newUser.first_name;
      this.user.lastName = newUser.last_name;
      
      this.switchTab('landing');

    } catch (err) {
      alert("Registration failed.");
    }
  }

  async login(event: Event) {
    event.preventDefault();
    try {
      // ANTI-GRAVITY LOCAL AUTHENTICATION SYSTEM
      const usersDB = JSON.parse(localStorage.getItem('antigravity_users_db') || '[]');
      
      const validUser = usersDB.find((u: any) => 
        (u.email === this.loginCreds.username || u.phone === this.loginCreds.username) &&
        u.password === this.loginCreds.password
      );

      if (validUser) {
        localStorage.setItem('traveloop_token', 'ag-auth-token-' + validUser.id);
        
        // Restore user data to memory for Profile viewing
        this.user.firstName = validUser.first_name;
        this.user.lastName = validUser.last_name;
        this.user.email = validUser.email;
        this.user.city = validUser.city;
        this.user.country = validUser.country;
        this.user.profilePic = validUser.profile_pic;
        
        this.switchTab('landing');
      } else {
        alert("User not found or invalid password! Please check your credentials.");
      }
    } catch (err) {
      alert("Login failed.");
    }
  }

  async forgotPassword() {
    if (!this.loginCreds.username) {
      alert("Please enter your email or phone number first.");
      return;
    }
    const usersDB = JSON.parse(localStorage.getItem('antigravity_users_db') || '[]');
    const userExists = usersDB.find((u: any) => u.email === this.loginCreds.username || u.phone === this.loginCreds.username);
    
    if (userExists) {
      alert("Password reset link sent to your contact method! (Anti-Gravity Auth)");
    } else {
      alert("User not found in system.");
    }
  }

  async requestOtp(method: string) {
    if (!this.loginCreds.username) {
      alert("Please enter your email or phone number in the top field to receive an OTP.");
      return;
    }
    
    const usersDB = JSON.parse(localStorage.getItem('antigravity_users_db') || '[]');
    const userExists = usersDB.find((u: any) => u.email === this.loginCreds.username || u.phone === this.loginCreds.username);
    
    if (userExists) {
      alert(`OTP sent successfully via ${method}. Hint: use 1234`);
      this.loginMode = 'otp';
      this.loginCreds.method = method;
    } else {
      alert("User not found in system.");
    }
  }

  async verifyOtp(event: Event) {
    event.preventDefault();
    if (this.loginCreds.otp !== '1234') {
      alert("Invalid OTP! Try 1234");
      return;
    }

    const usersDB = JSON.parse(localStorage.getItem('antigravity_users_db') || '[]');
    const validUser = usersDB.find((u: any) => u.email === this.loginCreds.username || u.phone === this.loginCreds.username);
    
    if (validUser) {
      localStorage.setItem('traveloop_token', 'ag-auth-token-' + validUser.id);
      this.user.firstName = validUser.first_name;
      this.user.lastName = validUser.last_name;
      this.user.email = validUser.email;
      this.user.city = validUser.city;
      this.user.country = validUser.country;
      this.user.profilePic = validUser.profile_pic;
      this.switchTab('landing');
    } else {
      alert("User not found!");
    }
  }

  logout() {
    localStorage.removeItem('traveloop_token');
    this.switchTab('login');
  }

  addItineraryDay() {
    const nextDay = this.itineraryDays.length + 1;
    this.itineraryDays.push({ day: nextDay, date: '', activities: [] });
  }
}
