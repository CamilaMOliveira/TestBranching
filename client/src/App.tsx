import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Login from "@/pages/login";
import Register from "@/pages/register";
import EventSetup from "@/pages/event-setup";
import Dashboard from "@/pages/dashboard";
import GuestHome from "@/pages/guest/guest-home";
import RSVP from "@/pages/guest/rsvp";
import GiftList from "@/pages/guest/gift-list";
import Payment from "@/pages/guest/payment";
import PaymentSuccess from "@/pages/guest/payment-success";
import Location from "@/pages/guest/location";
import Messages from "@/pages/guest/messages";
import GiftManagement from "@/pages/admin/gift-management";
import GuestManagement from "@/pages/admin/guest-management";
import LocationManagement from "@/pages/admin/location-management";
import MessagesManagement from "@/pages/admin/messages-management";
import MusicManagement from "@/pages/admin/music-management";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/event-setup" component={EventSetup} />
      <Route path="/dashboard" component={Dashboard} />
      
      {/* Guest Pages */}
      <Route path="/event/:id" component={GuestHome} />
      <Route path="/event/:id/rsvp" component={RSVP} />
      <Route path="/event/:id/gifts" component={GiftList} />
      <Route path="/event/:id/gifts/payment" component={Payment} />
      <Route path="/event/:id/gifts/success" component={PaymentSuccess} />
      <Route path="/event/:id/location" component={Location} />
      <Route path="/event/:id/messages" component={Messages} />
      
      {/* Admin Pages */}
      <Route path="/admin/gifts" component={GiftManagement} />
      <Route path="/admin/guests" component={GuestManagement} />
      <Route path="/admin/location" component={LocationManagement} />
      <Route path="/admin/messages" component={MessagesManagement} />
      <Route path="/admin/music" component={MusicManagement} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
