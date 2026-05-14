export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      alerts: {
        Row: {
          city: string | null
          created_at: string
          created_by: string | null
          id: string
          message: string
          region: string
          risk_level: string
          scheduled_at: string | null
          status: string | null
          target_audience: string | null
          updated_at: string
        }
        Insert: {
          city?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          message: string
          region: string
          risk_level?: string
          scheduled_at?: string | null
          status?: string | null
          target_audience?: string | null
          updated_at?: string
        }
        Update: {
          city?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          message?: string
          region?: string
          risk_level?: string
          scheduled_at?: string | null
          status?: string | null
          target_audience?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          admin_id: string | null
          created_at: string
          details: Json | null
          id: string
          ip_address: string | null
          resource_id: string | null
          resource_type: string | null
        }
        Insert: {
          action: string
          admin_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          resource_id?: string | null
          resource_type?: string | null
        }
        Update: {
          action?: string
          admin_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          resource_id?: string | null
          resource_type?: string | null
        }
        Relationships: []
      }
      hospital_reports: {
        Row: {
          available_beds: number | null
          created_at: string
          deaths: number | null
          dengue_cases: number | null
          emergency_cases: number | null
          fever_cases: number | null
          hospital_id: string
          icu_occupancy: number | null
          id: string
          report_date: string
          submitted_at: string
        }
        Insert: {
          available_beds?: number | null
          created_at?: string
          deaths?: number | null
          dengue_cases?: number | null
          emergency_cases?: number | null
          fever_cases?: number | null
          hospital_id: string
          icu_occupancy?: number | null
          id?: string
          report_date: string
          submitted_at?: string
        }
        Update: {
          available_beds?: number | null
          created_at?: string
          deaths?: number | null
          dengue_cases?: number | null
          emergency_cases?: number | null
          fever_cases?: number | null
          hospital_id?: string
          icu_occupancy?: number | null
          id?: string
          report_date?: string
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hospital_reports_hospital_id_fkey"
            columns: ["hospital_id"]
            isOneToOne: false
            referencedRelation: "hospitals"
            referencedColumns: ["id"]
          },
        ]
      }
      hospitals: {
        Row: {
          address: string | null
          bed_capacity: number | null
          city: string
          contact_email: string | null
          created_at: string
          current_status: string | null
          hospital_id: string
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          updated_at: string
          zone: string | null
        }
        Insert: {
          address?: string | null
          bed_capacity?: number | null
          city: string
          contact_email?: string | null
          created_at?: string
          current_status?: string | null
          hospital_id: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          updated_at?: string
          zone?: string | null
        }
        Update: {
          address?: string | null
          bed_capacity?: number | null
          city?: string
          contact_email?: string | null
          created_at?: string
          current_status?: string | null
          hospital_id?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          updated_at?: string
          zone?: string | null
        }
        Relationships: []
      }
      patients: {
        Row: {
          age: number | null
          anonymized: boolean | null
          city: string | null
          created_at: string
          diagnosis_date: string | null
          disease_type: string | null
          hospital_id: string | null
          id: string
          location: string | null
          notes: string | null
          severity: string | null
          status: string | null
          symptoms: string[] | null
          updated_at: string
        }
        Insert: {
          age?: number | null
          anonymized?: boolean | null
          city?: string | null
          created_at?: string
          diagnosis_date?: string | null
          disease_type?: string | null
          hospital_id?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          severity?: string | null
          status?: string | null
          symptoms?: string[] | null
          updated_at?: string
        }
        Update: {
          age?: number | null
          anonymized?: boolean | null
          city?: string | null
          created_at?: string
          diagnosis_date?: string | null
          disease_type?: string | null
          hospital_id?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          severity?: string | null
          status?: string | null
          symptoms?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patients_hospital_id_fkey"
            columns: ["hospital_id"]
            isOneToOne: false
            referencedRelation: "hospitals"
            referencedColumns: ["id"]
          },
        ]
      }
      predictions: {
        Row: {
          city: string | null
          confidence_interval: number | null
          created_at: string
          created_by: string | null
          expected_cases: number | null
          forecast_7day: Json | null
          id: string
          inputs: Json | null
          model_version: string | null
          outbreak_probability: number | null
          prediction_date: string
          region: string
          risk_level: string | null
        }
        Insert: {
          city?: string | null
          confidence_interval?: number | null
          created_at?: string
          created_by?: string | null
          expected_cases?: number | null
          forecast_7day?: Json | null
          id?: string
          inputs?: Json | null
          model_version?: string | null
          outbreak_probability?: number | null
          prediction_date: string
          region: string
          risk_level?: string | null
        }
        Update: {
          city?: string | null
          confidence_interval?: number | null
          created_at?: string
          created_by?: string | null
          expected_cases?: number | null
          forecast_7day?: Json | null
          id?: string
          inputs?: Json | null
          model_version?: string | null
          outbreak_probability?: number | null
          prediction_date?: string
          region?: string
          risk_level?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          amount: number | null
          cancel_at_period_end: boolean | null
          canceled_at: number | null
          created_at: string
          currency: string | null
          current_period_end: number | null
          current_period_start: number | null
          custom_field_data: Json | null
          customer_cancellation_comment: string | null
          customer_cancellation_reason: string | null
          customer_id: string | null
          ended_at: number | null
          ends_at: number | null
          id: string
          interval: string | null
          metadata: Json | null
          price_id: string | null
          started_at: number | null
          status: string | null
          stripe_id: string | null
          stripe_price_id: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          amount?: number | null
          cancel_at_period_end?: boolean | null
          canceled_at?: number | null
          created_at?: string
          currency?: string | null
          current_period_end?: number | null
          current_period_start?: number | null
          custom_field_data?: Json | null
          customer_cancellation_comment?: string | null
          customer_cancellation_reason?: string | null
          customer_id?: string | null
          ended_at?: number | null
          ends_at?: number | null
          id?: string
          interval?: string | null
          metadata?: Json | null
          price_id?: string | null
          started_at?: number | null
          status?: string | null
          stripe_id?: string | null
          stripe_price_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount?: number | null
          cancel_at_period_end?: boolean | null
          canceled_at?: number | null
          created_at?: string
          currency?: string | null
          current_period_end?: number | null
          current_period_start?: number | null
          custom_field_data?: Json | null
          customer_cancellation_comment?: string | null
          customer_cancellation_reason?: string | null
          customer_id?: string | null
          ended_at?: number | null
          ends_at?: number | null
          id?: string
          interval?: string | null
          metadata?: Json | null
          price_id?: string | null
          started_at?: number | null
          status?: string | null
          stripe_id?: string | null
          stripe_price_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      symptom_reports: {
        Row: {
          age: number | null
          ai_risk_score: number | null
          city: string | null
          created_at: string
          days_of_symptoms: number | null
          disease_breakdown: Json | null
          disease_flag: string | null
          id: string
          location: string | null
          platelet_count: number | null
          recommended_action: string | null
          report_date: string | null
          risk_level: string | null
          symptoms: string[] | null
          user_id: string | null
        }
        Insert: {
          age?: number | null
          ai_risk_score?: number | null
          city?: string | null
          created_at?: string
          days_of_symptoms?: number | null
          disease_breakdown?: Json | null
          disease_flag?: string | null
          id?: string
          location?: string | null
          platelet_count?: number | null
          recommended_action?: string | null
          report_date?: string | null
          risk_level?: string | null
          symptoms?: string[] | null
          user_id?: string | null
        }
        Update: {
          age?: number | null
          ai_risk_score?: number | null
          city?: string | null
          created_at?: string
          days_of_symptoms?: number | null
          disease_breakdown?: Json | null
          disease_flag?: string | null
          id?: string
          location?: string | null
          platelet_count?: number | null
          recommended_action?: string | null
          report_date?: string | null
          risk_level?: string | null
          symptoms?: string[] | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "symptom_reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_profiles: {
        Row: {
          city: string | null
          created_at: string
          hospital_ref_id: string | null
          id: string
          location: string | null
          notification_email: boolean | null
          notification_sms: boolean | null
          phone: string | null
          role: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          city?: string | null
          created_at?: string
          hospital_ref_id?: string | null
          id?: string
          location?: string | null
          notification_email?: boolean | null
          notification_sms?: boolean | null
          phone?: string | null
          role?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string | null
          created_at?: string
          hospital_ref_id?: string | null
          id?: string
          location?: string | null
          notification_email?: boolean | null
          notification_sms?: boolean | null
          phone?: string | null
          role?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_profiles_hospital_ref_id_fkey"
            columns: ["hospital_ref_id"]
            isOneToOne: false
            referencedRelation: "hospitals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      users: {
        Row: {
          avatar_url: string | null
          created_at: string
          credits: string | null
          email: string | null
          full_name: string | null
          id: string
          image: string | null
          name: string | null
          subscription: string | null
          token_identifier: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          credits?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          image?: string | null
          name?: string | null
          subscription?: string | null
          token_identifier: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          credits?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          image?: string | null
          name?: string | null
          subscription?: string | null
          token_identifier?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      webhook_events: {
        Row: {
          created_at: string
          data: Json | null
          event_type: string
          id: string
          modified_at: string
          stripe_event_id: string | null
          type: string
        }
        Insert: {
          created_at?: string
          data?: Json | null
          event_type: string
          id?: string
          modified_at?: string
          stripe_event_id?: string | null
          type: string
        }
        Update: {
          created_at?: string
          data?: Json | null
          event_type?: string
          id?: string
          modified_at?: string
          stripe_event_id?: string | null
          type?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
