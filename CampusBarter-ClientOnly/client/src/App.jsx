import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ItemProvider } from "./context/ItemContext";
import Home from "@/pages/Home";
import AddItem from "@/pages/AddItem";
import ItemDetails from "@/pages/ItemDetails";
import MyListings from "@/pages/MyListings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/add-item" component={AddItem} />
      <Route path="/item/:id" component={ItemDetails} />
      <Route path="/my-listings" component={MyListings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ItemProvider>
          <Toaster />
          <Router />
        </ItemProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
