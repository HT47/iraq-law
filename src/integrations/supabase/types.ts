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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      legal_amendments: {
        Row: {
          amended_by_document_id: string
          article_no: string | null
          created_at: string
          document_id: string
          id: string
          note: string | null
        }
        ComputedFields: never
        Insert: {
          amended_by_document_id: string
          article_no?: string | null
          created_at?: string
          document_id: string
          id?: string
          note?: string | null
        }
        Update: {
          amended_by_document_id?: string
          article_no?: string | null
          created_at?: string
          document_id?: string
          id?: string
          note?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "legal_amendments_amended_by_document_id_fkey"
            columns: ["amended_by_document_id"]
            isOneToOne: false
            referencedRelation: "legal_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legal_amendments_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "legal_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_articles: {
        Row: {
          applies_in_krg: boolean
          article_no: string
          created_at: string
          document_id: string
          embedding: string | null
          heading: string | null
          id: string
          sort_order: number
          text: string
          text_normalized: string
        }
        ComputedFields: never
        Insert: {
          applies_in_krg?: boolean
          article_no: string
          created_at?: string
          document_id: string
          embedding?: string | null
          heading?: string | null
          id?: string
          sort_order: number
          text: string
          text_normalized: string
        }
        Update: {
          applies_in_krg?: boolean
          article_no?: string
          created_at?: string
          document_id?: string
          embedding?: string | null
          heading?: string | null
          id?: string
          sort_order?: number
          text?: string
          text_normalized?: string
        }
        Relationships: [
          {
            foreignKeyName: "legal_articles_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "legal_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_documents: {
        Row: {
          created_at: string
          doc_type: string
          gazette_date: string | null
          gazette_issue: string | null
          id: string
          jurisdiction: Database["public"]["Enums"]["legal_jurisdiction"]
          language: string
          license_note: string | null
          number: string | null
          sha256: string
          source_url: string | null
          status: Database["public"]["Enums"]["legal_status"]
          status_verified_at: string | null
          title_ar: string | null
          title_ckb: string | null
          title_en: string | null
          updated_at: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doc_type: string
          gazette_date?: string | null
          gazette_issue?: string | null
          id?: string
          jurisdiction: Database["public"]["Enums"]["legal_jurisdiction"]
          language: string
          license_note?: string | null
          number?: string | null
          sha256: string
          source_url?: string | null
          status?: Database["public"]["Enums"]["legal_status"]
          status_verified_at?: string | null
          title_ar?: string | null
          title_ckb?: string | null
          title_en?: string | null
          updated_at?: string
          year?: number | null
        }
        Update: {
          created_at?: string
          doc_type?: string
          gazette_date?: string | null
          gazette_issue?: string | null
          id?: string
          jurisdiction?: Database["public"]["Enums"]["legal_jurisdiction"]
          language?: string
          license_note?: string | null
          number?: string | null
          sha256?: string
          source_url?: string | null
          status?: Database["public"]["Enums"]["legal_status"]
          status_verified_at?: string | null
          title_ar?: string | null
          title_ckb?: string | null
          title_en?: string | null
          updated_at?: string
          year?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      search_legal_articles: {
        Args: {
          p_jurisdiction?: Database["public"]["Enums"]["legal_jurisdiction"]
          p_limit?: number
          q: string
        }
        Returns: {
          applies_in_krg: boolean
          article_id: string
          article_no: string
          article_text: string
          doc_number: string
          doc_status: Database["public"]["Enums"]["legal_status"]
          doc_type: string
          doc_year: number
          document_id: string
          heading: string
          jurisdiction: Database["public"]["Enums"]["legal_jurisdiction"]
          score: number
          status_verified_at: string
          title_ar: string
          title_ckb: string
          title_en: string
        }[]
      }
    }
    Enums: {
      legal_jurisdiction: "federal" | "krg"
      legal_status: "in_force" | "amended" | "repealed"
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
    Enums: {
      legal_jurisdiction: ["federal", "krg"],
      legal_status: ["in_force", "amended", "repealed"],
    },
  },
} as const
