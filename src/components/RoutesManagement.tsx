"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, Plane, MapPin, Building2, Clock, Timer, DollarSign, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { FlightRoute } from "@/types/route"
import RouteFormDialog from "./RouteFormDialog"
import DeleteConfirmDialog from "./DeleteConfirmDialog"

export default function RoutesManagement() {
  const [routes, setRoutes] = useState<FlightRoute[]>([
    {
      id: "1",
      origin: "JFK",
      destination: "LAX",
      airline: "American Airlines",
      departureTime: "09:00 AM",
      arrivalTime: "12:30 PM",
      price: 299.99,
      flightNumber: "AA123",
      duration: "5h 30m"
    },
    {
      id: "2",
      origin: "ORD",
      destination: "MIA",
      airline: "United Airlines",
      departureTime: "02:15 PM",
      arrivalTime: "06:45 PM",
      price: 249.50,
      flightNumber: "UA456",
      duration: "4h 30m"
    },
    {
      id: "3",
      origin: "DFW",
      destination: "SEA",
      airline: "Delta Airlines",
      departureTime: "11:30 AM",
      arrivalTime: "02:00 PM",
      price: 329.00,
      flightNumber: "DL789",
      duration: "4h 30m"
    }
  ])
  
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [editingRoute, setEditingRoute] = useState<FlightRoute | null>(null)
  const [deletingRoute, setDeletingRoute] = useState<FlightRoute | null>(null)

  const handleAddRoute = (data: Omit<FlightRoute, "id">) => {
    const newRoute: FlightRoute = {
      ...data,
      id: Date.now().toString()
    }
    setRoutes([...routes, newRoute])
    setIsFormOpen(false)
  }

  const handleEditRoute = (data: Omit<FlightRoute, "id">) => {
    if (editingRoute) {
      setRoutes(routes.map(route => 
        route.id === editingRoute.id ? { ...data, id: route.id } : route
      ))
      setEditingRoute(null)
      setIsFormOpen(false)
    }
  }

  const handleDeleteRoute = () => {
    if (deletingRoute) {
      setRoutes(routes.filter(route => route.id !== deletingRoute.id))
      setDeletingRoute(null)
      setIsDeleteOpen(false)
    }
  }

  const openEditDialog = (route: FlightRoute) => {
    setEditingRoute(route)
    setIsFormOpen(true)
  }

  const openDeleteDialog = (route: FlightRoute) => {
    setDeletingRoute(route)
    setIsDeleteOpen(true)
  }

  const closeFormDialog = () => {
    setIsFormOpen(false)
    setEditingRoute(null)
  }

  const closeDeleteDialog = () => {
    setIsDeleteOpen(false)
    setDeletingRoute(null)
  }

  return (
    <div className="p-8">
      {/* Header Section with Stats */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#5E2B45] rounded-lg">
                <Plane className="w-6 h-6 text-[#FFFAFA]" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">Flight Routes Management</h1>
            </div>
            <p className="text-muted-foreground ml-14">Manage and organize all available flight routes</p>
          </div>
          <Button 
            onClick={() => setIsFormOpen(true)}
            className="bg-[#5E2B45] hover:bg-[#7A3E5C] text-[#FFFAFA]"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Route
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="p-4 border-border">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#5E2B45]/10 rounded-lg">
                <Plane className="w-6 h-6 text-[#5E2B45]" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Routes</p>
                <p className="text-2xl font-bold text-foreground">{routes.length}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 border-border">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#7A3E5C]/10 rounded-lg">
                <Building2 className="w-6 h-6 text-[#7A3E5C]" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Airlines</p>
                <p className="text-2xl font-bold text-foreground">
                  {new Set(routes.map(r => r.airline)).size}
                </p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 border-border">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#8B5A70]/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-[#8B5A70]" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg. Price</p>
                <p className="text-2xl font-bold text-foreground">
                  ${routes.length > 0 ? (routes.reduce((sum, r) => sum + r.price, 0) / routes.length).toFixed(2) : "0.00"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card className="border-border shadow-sm">
        <div className="p-6">
          {routes.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex p-4 bg-[#5E2B45]/10 rounded-full mb-4">
                <Plane className="w-16 h-16 text-[#5E2B45]" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No Routes Available</h3>
              <p className="text-muted-foreground mb-6">Get started by adding your first flight route</p>
              <Button 
                onClick={() => setIsFormOpen(true)}
                className="bg-[#5E2B45] hover:bg-[#7A3E5C] text-[#FFFAFA]"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Route
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead className="font-semibold">
                      <div className="flex items-center gap-2">
                        <Plane className="w-4 h-4 text-[#5E2B45]" />
                        Flight No.
                      </div>
                    </TableHead>
                    <TableHead className="font-semibold">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#5E2B45]" />
                        Route
                      </div>
                    </TableHead>
                    <TableHead className="font-semibold">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#5E2B45]" />
                        Airline
                      </div>
                    </TableHead>
                    <TableHead className="font-semibold">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#5E2B45]" />
                        Departure
                      </div>
                    </TableHead>
                    <TableHead className="font-semibold">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#5E2B45]" />
                        Arrival
                      </div>
                    </TableHead>
                    <TableHead className="font-semibold">
                      <div className="flex items-center gap-2">
                        <Timer className="w-4 h-4 text-[#5E2B45]" />
                        Duration
                      </div>
                    </TableHead>
                    <TableHead className="font-semibold">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-[#5E2B45]" />
                        Price
                      </div>
                    </TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {routes.map((route) => (
                    <TableRow key={route.id} className="border-border hover:bg-muted/50">
                      <TableCell className="font-medium">{route.flightNumber}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{route.origin}</span>
                          <ArrowRight className="w-4 h-4 text-[#7A3E5C]" />
                          <span className="font-semibold">{route.destination}</span>
                        </div>
                      </TableCell>
                      <TableCell>{route.airline}</TableCell>
                      <TableCell>{route.departureTime}</TableCell>
                      <TableCell>{route.arrivalTime}</TableCell>
                      <TableCell>{route.duration}</TableCell>
                      <TableCell className="font-semibold">${route.price.toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEditDialog(route)}
                            className="hover:bg-[#7A3E5C] hover:text-[#FFFAFA] hover:border-[#7A3E5C]"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openDeleteDialog(route)}
                            className="hover:bg-destructive hover:text-destructive-foreground hover:border-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </Card>

      <RouteFormDialog
        open={isFormOpen}
        onClose={closeFormDialog}
        onSubmit={editingRoute ? handleEditRoute : handleAddRoute}
        route={editingRoute}
      />

      <DeleteConfirmDialog
        open={isDeleteOpen}
        onClose={closeDeleteDialog}
        onConfirm={handleDeleteRoute}
        routeInfo={deletingRoute ? `${deletingRoute.flightNumber}: ${deletingRoute.origin} → ${deletingRoute.destination}` : undefined}
      />
    </div>
  )
}