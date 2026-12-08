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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          contact: string | null
          created_at: string
          decision_email_error: string | null
          decision_email_sent: boolean
          decision_email_sent_at: string | null
          decision_email_status: string | null
          decision_email_to: string | null
          decision_email_type: string | null
          email_log: NonNullable<Json>
          handle: string
          id: string
          links: string | null
          name: string
          notes: string | null
          pitch: string
          platform: string | null
          reviewed_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          contact?: string | null
          created_at?: string
          decision_email_error?: string | null
          decision_email_sent?: boolean
          decision_email_sent_at?: string | null
          decision_email_status?: string | null
          decision_email_to?: string | null
          decision_email_type?: string | null
          email_log?: NonNullable<Json>
          handle: string
          id?: string
          links?: string | null
          name: string
          notes?: string | null
          pitch: string
          platform?: string | null
          reviewed_at?: string | null
          status?: string
        }
        Update: {
          contact?: string | null
          created_at?: string
          decision_email_error?: string | null
          decision_email_sent?: boolean
          decision_email_sent_at?: string | null
          decision_email_status?: string | null
          decision_email_to?: string | null
          decision_email_type?: string | null
          email_log?: NonNullable<Json>
          handle?: string
          id?: string
          links?: string | null
          name?: string
          notes?: string | null
          pitch?: string
          platform?: string | null
          reviewed_at?: string | null
          status?: string
        }
        Relationships: []
      }
      bulletins: {
        Row: {
          body: string
          code: string
          created_at: string
          date_label: string
          id: string
          position: number
          published: boolean
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          code: string
          created_at?: string
          date_label?: string
          id?: string
          position?: number
          published?: boolean
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          code?: string
          created_at?: string
          date_label?: string
          id?: string
          position?: number
          published?: boolean
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      directory_publication: {
        Row: {
          file: string
          published: boolean
        }
        ComputedFields: never
        Insert: {
          file: string
          published?: boolean
        }
        Update: {
          file?: string
          published?: boolean
        }
        Relationships: []
      }
      guest_presence: {
        Row: {
          file: string
          inside: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          file: string
          inside?: boolean
          updated_at?: string
        }
        Update: {
          file?: string
          inside?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      guests: {
        Row: {
          aliases: string
          background: string
          bio: string
          categories: string
          clearance: string
          created_at: string
          deleted: boolean
          file: string
          highlights: string
          id: string
          image_url: string | null
          location: string | null
          name: string
          platform: string | null
          published: boolean
          role: string
          socials: NonNullable<Json>
          streaming_history: string
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          aliases?: string
          background?: string
          bio?: string
          categories?: string
          clearance?: string
          created_at?: string
          deleted?: boolean
          file: string
          highlights?: string
          id?: string
          image_url?: string | null
          location?: string | null
          name: string
          platform?: string | null
          published?: boolean
          role?: string
          socials?: NonNullable<Json>
          streaming_history?: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          aliases?: string
          background?: string
          bio?: string
          categories?: string
          clearance?: string
          created_at?: string
          deleted?: boolean
          file?: string
          highlights?: string
          id?: string
          image_url?: string | null
          location?: string | null
          name?: string
          platform?: string | null
          published?: boolean
          role?: string
          socials?: NonNullable<Json>
          streaming_history?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      site_banner: {
        Row: {
          enabled: boolean
          id: number
          link: string | null
          message: string
          messages: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id?: number
          link?: string | null
          message?: string
          messages?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          id?: number
          link?: string | null
          message?: string
          messages?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      site_notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          title: string
          tone: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          title: string
          tone?: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          title?: string
          tone?: string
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
