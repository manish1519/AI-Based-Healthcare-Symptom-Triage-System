'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, Users, Calendar, Phone, Mail, Eye } from 'lucide-react'
import { toast } from 'sonner'
import { format } from 'date-fns'

interface Patient {
  id: string
  name: string
  age: number
  gender: string
  phone?: string
  email?: string
  createdAt: string
  visitCount: number
}

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [patientHistory, setPatientHistory] = useState<any>(null)
  const [showHistory, setShowHistory] = useState(false)

  useEffect(() => {
    fetchPatients()
  }, [])

  useEffect(() => {
    const filtered = patients.filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone?.includes(searchTerm)
    )
    setFilteredPatients(filtered)
  }, [searchTerm, patients])

  const fetchPatients = async () => {
    try {
      const response = await fetch('/api/patients')
      const result = await response.json()
      
      if (result.success) {
        setPatients(result.patients)
        setFilteredPatients(result.patients)
      } else {
        toast.error('Failed to fetch patients')
      }
    } catch (error) {
      toast.error('Network error fetching patients')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchPatientHistory = async (patientId: string) => {
    try {
      const response = await fetch(`/api/patient/${patientId}/history`)
      const result = await response.json()
      
      if (result.success) {
        setPatientHistory(result)
        setShowHistory(true)
      } else {
        toast.error('Failed to fetch patient history')
      }
    } catch (error) {
      toast.error('Network error fetching history')
    }
  }

  const handleViewHistory = (patient: Patient) => {
    setSelectedPatient(patient)
    fetchPatientHistory(patient.id)
  }

  const getTriageColor = (category: string) => {
    switch (category) {
      case 'Emergency': return 'bg-red-100 text-red-800 border-red-200'
      case 'Urgent': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'Consult Doctor': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'Self Care': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Users className="h-8 w-8" />
          Patients
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage and view patient records and triage history
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search patients by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Patients Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPatients.map((patient) => (
            <Card key={patient.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{patient.name}</CardTitle>
                <CardDescription className="flex items-center gap-4">
                  <span>{patient.age} years</span>
                  <span>{patient.gender}</span>
                  <Badge variant="secondary">{patient.visitCount} visits</Badge>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  {patient.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3" />
                      {patient.email}
                    </div>
                  )}
                  {patient.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-3 w-3" />
                      {patient.phone}
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3 w-3" />
                    Registered {format(new Date(patient.createdAt), 'MMM d, yyyy')}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-4"
                  onClick={() => handleViewHistory(patient)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View History
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filteredPatients.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No patients found</h3>
          <p className="text-muted-foreground">
            {searchTerm ? 'Try adjusting your search terms' : 'No patients registered yet'}
          </p>
        </div>
      )}

      {/* Patient History Modal */}
      {showHistory && patientHistory && selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold">{selectedPatient.name}</h2>
                  <p className="text-muted-foreground">
                    {selectedPatient.age} years • {selectedPatient.gender} • {patientHistory.totalVisits} visits
                  </p>
                </div>
                <Button variant="outline" onClick={() => setShowHistory(false)}>
                  Close
                </Button>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Visit History</h3>
                {patientHistory.visits.length === 0 ? (
                  <p className="text-muted-foreground">No visits recorded</p>
                ) : (
                  patientHistory.visits.map((visit: any) => (
                    <Card key={visit.id}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-base">
                              {format(new Date(visit.visitDate), 'MMMM d, yyyy')}
                            </CardTitle>
                            <CardDescription>
                              Duration: {visit.durationDays} days
                            </CardDescription>
                          </div>
                          <Badge className={getTriageColor(visit.triageCategory)}>
                            {visit.triageCategory}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Symptoms:</h4>
                            <div className="flex flex-wrap gap-1">
                              {visit.symptomDetails.map((symptom: string, index: number) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          {visit.notes && (
                            <div>
                              <h4 className="font-medium text-sm mb-1">Notes:</h4>
                              <p className="text-sm text-muted-foreground">{visit.notes}</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
