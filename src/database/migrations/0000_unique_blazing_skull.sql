CREATE TYPE "public"."currency" AS ENUM('RUB', 'USD', 'EUR');--> statement-breakpoint
CREATE TYPE "public"."opportunity_category" AS ENUM('website', 'ecommerce', 'web_app', 'react_next', 'opencart', 'cms', 'landing', 'automation', 'ui_ux');--> statement-breakpoint
CREATE TYPE "public"."opportunity_status" AS ENUM('new', 'reviewing', 'shortlisted', 'contacted', 'won', 'dismissed', 'archived');--> statement-breakpoint
CREATE TYPE "public"."scan_status" AS ENUM('running', 'succeeded', 'failed');--> statement-breakpoint
CREATE TYPE "public"."source_activity" AS ENUM('active', 'paused', 'failing');--> statement-breakpoint
CREATE TYPE "public"."source_type" AS ENUM('rss', 'html', 'job_board', 'forum');--> statement-breakpoint
CREATE TABLE "opportunities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"source_id" uuid NOT NULL,
	"original_url" text NOT NULL,
	"budget_amount" integer,
	"budget_currency" "currency",
	"published_at" timestamp with time zone,
	"discovered_at" timestamp with time zone NOT NULL,
	"technologies" text[] NOT NULL,
	"category" "opportunity_category" NOT NULL,
	"relevance_score" integer NOT NULL,
	"status" "opportunity_status" DEFAULT 'new' NOT NULL,
	"score_reason" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "opportunities_relevance_range" CHECK ("opportunities"."relevance_score" between 0 and 100),
	CONSTRAINT "opportunities_budget_non_negative" CHECK ("opportunities"."budget_amount" is null or "opportunities"."budget_amount" >= 0)
);
--> statement-breakpoint
CREATE TABLE "scan_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_id" uuid,
	"started_at" timestamp with time zone NOT NULL,
	"finished_at" timestamp with time zone,
	"status" "scan_status" NOT NULL,
	"listings_found" integer DEFAULT 0 NOT NULL,
	"error_message" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "search_rules" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"keywords" text[] NOT NULL,
	"exclusions" text[] NOT NULL,
	"min_budget_amount" integer,
	"min_budget_currency" "currency" DEFAULT 'RUB' NOT NULL,
	"categories" "opportunity_category"[] NOT NULL,
	"monitoring_enabled" boolean DEFAULT true NOT NULL,
	"interval_minutes" integer DEFAULT 60 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "search_rules_budget_non_negative" CHECK ("search_rules"."min_budget_amount" is null or "search_rules"."min_budget_amount" >= 0),
	CONSTRAINT "search_rules_interval_allowed" CHECK ("search_rules"."interval_minutes" in (15, 30, 60, 180, 1440))
);
--> statement-breakpoint
CREATE TABLE "sources" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"type" "source_type" NOT NULL,
	"url" text NOT NULL,
	"activity" "source_activity" DEFAULT 'active' NOT NULL,
	"last_checked_at" timestamp with time zone,
	"listings_found" integer DEFAULT 0 NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"display_name" text NOT NULL,
	"specialization" text DEFAULT '' NOT NULL,
	"technologies" text[] NOT NULL,
	"skills" text[] NOT NULL,
	"experience_summary" text DEFAULT '' NOT NULL,
	"portfolio_links" jsonb NOT NULL,
	"preferred_categories" "opportunity_category"[] NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "opportunities" ADD CONSTRAINT "opportunities_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scan_runs" ADD CONSTRAINT "scan_runs_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "opportunities_status_idx" ON "opportunities" USING btree ("status");--> statement-breakpoint
CREATE INDEX "opportunities_discovered_idx" ON "opportunities" USING btree ("discovered_at");--> statement-breakpoint
CREATE INDEX "opportunities_relevance_idx" ON "opportunities" USING btree ("relevance_score");--> statement-breakpoint
CREATE INDEX "opportunities_source_idx" ON "opportunities" USING btree ("source_id");