CREATE TYPE "public"."channel" AS ENUM('x_post', 'note_short', 'note_long');--> statement-breakpoint
CREATE TYPE "public"."content_status" AS ENUM('draft', 'edited', 'copied', 'published', 'archived');--> statement-breakpoint
CREATE TABLE "contents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"channel" "channel" NOT NULL,
	"status" "content_status" DEFAULT 'draft' NOT NULL,
	"theme" text NOT NULL,
	"title" text,
	"body" text NOT NULL,
	"body_edited" text,
	"hashtags" text[],
	"character_count" integer,
	"metadata" jsonb,
	"is_favorite" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "generations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"content_id" uuid,
	"channel" "channel" NOT NULL,
	"theme" text NOT NULL,
	"system_prompt" text NOT NULL,
	"user_prompt" text NOT NULL,
	"raw_response" text,
	"input_tokens" integer,
	"output_tokens" integer,
	"duration_ms" integer,
	"error_message" text,
	"is_success" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "generations" ADD CONSTRAINT "generations_content_id_contents_id_fk" FOREIGN KEY ("content_id") REFERENCES "public"."contents"("id") ON DELETE no action ON UPDATE no action;