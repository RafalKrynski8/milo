export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          created_at: string
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          onboarding_completed: boolean | null
          rank_id: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          unit: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          first_name?: string | null
          id: string
          last_name?: string | null
          onboarding_completed?: boolean | null
          rank_id?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          unit?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          onboarding_completed?: boolean | null
          rank_id?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_rank_id_fkey"
            columns: ["rank_id"]
            isOneToOne: false
            referencedRelation: "ranks"
            referencedColumns: ["id"]
          },
        ]
      }
      wiki_articles: {
        Row: {
          author_id: string | null
          category_id: string | null
          content: string | null
          created_at: string
          id: string
          image_url: string | null
          published: boolean | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          category_id?: string | null
          content?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          published?: boolean | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          category_id?: string | null
          content?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          published?: boolean | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wiki_articles_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wiki_articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "wiki_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      wiki_categories: {
        Row: {
          created_at: string
          description: string | null
          icon_name: string | null
          id: string
          order_index: number | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          icon_name?: string | null
          id?: string
          order_index?: number | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon_name?: string | null
          id?: string
          order_index?: number | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      physical_standards: {
        Row: {
          age_max: number | null
          age_min: number | null
          created_at: string
          gender: Database["public"]["Enums"]["gender_code"] | null
          id: string
          performance_value: string | null
          score: number | null
          test_type: string
          updated_at: string
        }
        Insert: {
          age_max?: number | null
          age_min?: number | null
          created_at?: string
          gender?: Database["public"]["Enums"]["gender_code"] | null
          id?: string
          performance_value?: string | null
          score?: number | null
          test_type: string
          updated_at?: string
        }
        Update: {
          age_max?: number | null
          age_min?: number | null
          created_at?: string
          gender?: Database["public"]["Enums"]["gender_code"] | null
          id?: string
          performance_value?: string | null
          score?: number | null
          test_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      ranks: {
        Row: {
          abbreviation: string
          category: Database["public"]["Enums"]["rank_category"] | null
          created_at: string
          id: string
          image_url: string | null
          name: string
          order_index: number | null
          updated_at: string
        }
        Insert: {
          abbreviation: string
          category?: Database["public"]["Enums"]["rank_category"] | null
          created_at?: string
          id?: string
          image_url?: string | null
          name: string
          order_index?: number | null
          updated_at?: string
        }
        Update: {
          abbreviation?: string
          category?: Database["public"]["Enums"]["rank_category"] | null
          created_at?: string
          id?: string
          image_url?: string | null
          name?: string
          order_index?: number | null
          updated_at?: string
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
      gender_code: "M" | "F" | "X"
      rank_category: "volunteer" | "nco" | "officer"
      user_role: "candidate" | "soldier" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  ref: {
    Tables: {
      [_ in never]: never
    }
  }
  game: {
    Tables: {
      activity_log: {
        Row: {
          activity_type: string
          created_at: string | null
          id: string
          metadata: Json | null
          user_id: string | null
          xp_earned: number
        }
        Insert: {
          activity_type: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string | null
          xp_earned: number
        }
        Update: {
          activity_type?: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string | null
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_progress: {
        Row: {
          last_activity_date: string | null
          level: number | null
          streak_current: number | null
          streak_max: number | null
          updated_at: string | null
          user_id: string
          xp_total: number | null
        }
        Insert: {
          last_activity_date?: string | null
          level?: number | null
          streak_current?: number | null
          streak_max?: number | null
          updated_at?: string | null
          user_id: string
          xp_total?: number | null
        }
        Update: {
          last_activity_date?: string | null
          level?: number | null
          streak_current?: number | null
          streak_max?: number | null
          updated_at?: string | null
          user_id?: string
          xp_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "user_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
  }
}
