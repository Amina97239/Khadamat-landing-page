export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      customers: {
        Row: {
          id: string
          created_at: string
          name: string
          phone: string
          city: string
          service_needed: string
        }
        Insert: {
          id?: string
          created_at?: string
          name: string
          phone: string
          city: string
          service_needed: string
        }
        Update: {
          id?: string
          created_at?: string
          name?: string
          phone?: string
          city?: string
          service_needed?: string
        }
      }
      providers: {
        Row: {
          id: string
          created_at: string
          name: string
          phone: string
          city: string
          service_type: string
          years_experience: number
        }
        Insert: {
          id?: string
          created_at?: string
          name: string
          phone: string
          city: string
          service_type: string
          years_experience: number
        }
        Update: {
          id?: string
          created_at?: string
          name?: string
          phone?: string
          city?: string
          service_type?: string
          years_experience?: number
        }
      }
    }
  }
}
