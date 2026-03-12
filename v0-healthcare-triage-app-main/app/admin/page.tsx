'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Filter, Download, Calendar, Shield, Users, Activity } from 'lucide-react'
import { toast } from 'sonner'
import { format } from 'date-fns'

interface Visit {
  id: string
  patientName: string
  patientAge: number
  patientGender: string
  patientPhone: string
  patientEmail: string
  symptoms: string[]
  symptomDetails: string[]
  durationDays: number
  severity: string
  triageCategory: string
  notes?: string
  createdAt: string
}

export default function AdminDashboard() {
  const [visits, setVisits] = useState<Visit[]>([])
  const [filteredVisits, setFilteredVisits] = useState<Visit[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: 'all',
    startDate: '',
    endDate: '',
    searchTerm: '',
  })

  useEffect(() => {
    fetchVisits()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [visits, filters])

  const fetchVisits = async () => {
    try {
      const response = await fetch('/api/admin/visits')
      const result = await response.json()
      
      if (result.success) {
        setVisits(result.visits)
        setFilteredVisits(result.visits)
      } else {
        toast.error('Failed to fetch visits data')
      }
    } catch (error) {
      toast.error('Network error fetching visits')
    } finally {
      setIsLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = visits

    // Apply category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(visit => visit.triageCategory === filters.category)
    }

    // Apply date range filter
    if (filters.startDate) {
      filtered = filtered.filter(visit => 
        new Date(visit.createdAt) >= new Date(filters.startDate)
      )
    }

    if (filters.endDate) {
      filtered = filtered.filter(visit => 
        new Date(visit.createdAt) <= new Date(filters.endDate)
      )
    }

    // Apply search filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase()
      filtered = filtered.filter(visit =>
        visit.patientName.toLowerCase().includes(searchLower) ||
        visit.patientEmail?.toLowerCase().includes(searchLower) ||
        visit.patientPhone?.includes(searchLower) ||
        visit.symptomDetails.some(symptom => 
          symptom.toLowerCase().includes(searchLower)
        )
      )
    }

    setFilteredVisits(filtered)
  }

  const handleExportCSV = async () => {
    try {
      const params = new URLSearchParams({
        category: filters.category,
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
        export: 'csv',
      })

      const response = await fetch(`/api/admin/visits?${params}`)
      
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `triage-visits-${format(new Date(), 'yyyy-MM-dd')}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        toast.success('CSV exported successfully')
      } else {
        toast.error('Failed to export CSV')
      }
    } catch (error) {
      toast.error('Error exporting CSV')
    }
  }

  const getTriageColor = (category: string) => {
    switch (category) {
      case 'Emergency': return 'bg-red-100 text-red-800 border-red-200'
      case 'Urgent': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'Consult Doctor': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Self Care': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStats = () => {
    const total = visits.length
    const emergency = visits.filter(v => v.triageCategory === 'Emergency').length
    const urgent = visits.filter(v => v.triageCategory === 'Urgent').length
    const consult = visits.filter(v => v.triageCategory === 'Consult Doctor').length
    const selfCare = visits.filter(v => v.triageCategory === 'Self Care').length

    return { total, emergency, urgent, consult, selfCare }
  }

  const stats = getStats()

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Shield className="h-8 w-8" />
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage and analyze all triage visits
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Visits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Emergency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.emergency}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? Math.round((stats.emergency / stats.total) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.urgent}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? Math.round((stats.urgent / stats.total) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Consult Doctor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.consult}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? Math.round((stats.consult / stats.total) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Self Care</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.selfCare}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? Math.round((stats.selfCare / stats.total) * 100) : 0}% of total
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search patients or symptoms..."
                  value={filters.searchTerm}
                  onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <Select value={filters.category} onValueChange={(value) => setFilters(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                  <SelectItem value="Urgent">Urgent</SelectItem>
                  <SelectItem value="Consult Doctor">Consult Doctor</SelectItem>
                  <SelectItem value="Self Care">Self Care</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Start Date</label>
              <Input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">End Date</label>
              <Input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <Button onClick={handleExportCSV} variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
            <Button onClick={() => setFilters({ category: 'all', startDate: '', endDate: '', searchTerm: '' })} variant="outline">
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Visits ({filteredVisits.length})
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Age/Gender</TableHead>
                    <TableHead>Symptoms</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVisits.map((visit) => (
                    <TableRow key={visit.id}>
                      <TableCell>
                        <div className="text-sm">
                          {format(new Date(visit.createdAt), 'MMM d, yyyy')}
                          <div className="text-xs text-muted-foreground">
                            {format(new Date(visit.createdAt), 'h:mm a')}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{visit.patientName}</div>
                        <div className="text-xs text-muted-foreground">{visit.patientEmail}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {visit.patientAge}y
                          <div className="text-xs text-muted-foreground">{visit.patientGender}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="flex flex-wrap gap-1">
                            {visit.symptomDetails.slice(0, 3).map((symptom, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {symptom}
                              </Badge>
                            ))}
                            {visit.symptomDetails.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{visit.symptomDetails.length - 3}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{visit.durationDays} days</TableCell>
                      <TableCell>
                        <Badge className={getTriageColor(visit.triageCategory)}>
                          {visit.triageCategory}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs truncate text-sm text-muted-foreground">
                          {visit.notes || '-'}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredVisits.length === 0 && (
                <div className="text-center py-12">
                  <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No visits found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your filters or search terms
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
