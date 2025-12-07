"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { MapPin, Building2, Hash, Clock, Timer, DollarSign, Plane } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FlightRoute } from "@/types/route"

interface RouteFormDialogProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: Omit<FlightRoute, "id">) => void
  route?: FlightRoute | null
}

export default function RouteFormDialog({ open, onClose, onSubmit, route }: RouteFormDialogProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Omit<FlightRoute, "id">>()

  useEffect(() => {
    if (route) {
      reset(route)
    } else {
      reset({
        origin: "",
        destination: "",
        airline: "",
        departureTime: "",
        arrivalTime: "",
        price: 0,
        flightNumber: "",
        duration: ""
      })
    }
  }, [route, reset])

  const handleFormSubmit = (data: Omit<FlightRoute, "id">) => {
    onSubmit(data)
    reset()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] bg-card border-border">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#5E2B45] rounded-lg">
              <Plane className="w-6 h-6 text-[#FFFAFA]" />
            </div>
            <DialogTitle className="text-2xl font-bold text-foreground">
              {route ? "Edit Flight Route" : "Add New Flight Route"}
            </DialogTitle>
          </div>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="origin" className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#5E2B45]" />
                Origin
              </Label>
              <Input
                id="origin"
                {...register("origin", { required: "Origin is required" })}
                placeholder="e.g., JFK"
              />
              {errors.origin && <p className="text-destructive text-sm">{errors.origin.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="destination" className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#7A3E5C]" />
                Destination
              </Label>
              <Input
                id="destination"
                {...register("destination", { required: "Destination is required" })}
                placeholder="e.g., LAX"
              />
              {errors.destination && <p className="text-destructive text-sm">{errors.destination.message}</p>}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="airline" className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#5E2B45]" />
                Airline
              </Label>
              <Input
                id="airline"
                {...register("airline", { required: "Airline is required" })}
                placeholder="e.g., American Airlines"
              />
              {errors.airline && <p className="text-destructive text-sm">{errors.airline.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="flightNumber" className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-[#5E2B45]" />
                Flight Number
              </Label>
              <Input
                id="flightNumber"
                {...register("flightNumber", { required: "Flight number is required" })}
                placeholder="e.g., AA123"
              />
              {errors.flightNumber && <p className="text-destructive text-sm">{errors.flightNumber.message}</p>}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="departureTime" className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#5E2B45]" />
                Departure Time
              </Label>
              <Input
                id="departureTime"
                {...register("departureTime", { required: "Departure time is required" })}
                placeholder="e.g., 09:00 AM"
              />
              {errors.departureTime && <p className="text-destructive text-sm">{errors.departureTime.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="arrivalTime" className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#7A3E5C]" />
                Arrival Time
              </Label>
              <Input
                id="arrivalTime"
                {...register("arrivalTime", { required: "Arrival time is required" })}
                placeholder="e.g., 12:30 PM"
              />
              {errors.arrivalTime && <p className="text-destructive text-sm">{errors.arrivalTime.message}</p>}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration" className="flex items-center gap-2">
                <Timer className="w-4 h-4 text-[#5E2B45]" />
                Duration
              </Label>
              <Input
                id="duration"
                {...register("duration", { required: "Duration is required" })}
                placeholder="e.g., 5h 30m"
              />
              {errors.duration && <p className="text-destructive text-sm">{errors.duration.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="price" className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-[#5E2B45]" />
                Price ($)
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                {...register("price", { 
                  required: "Price is required",
                  min: { value: 0, message: "Price must be positive" }
                })}
                placeholder="e.g., 299.99"
              />
              {errors.price && <p className="text-destructive text-sm">{errors.price.message}</p>}
            </div>
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#5E2B45] hover:bg-[#7A3E5C] text-[#FFFAFA]">
              {route ? "Update Route" : "Add Route"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}