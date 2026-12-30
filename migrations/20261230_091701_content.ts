import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_notices_tag" AS ENUM('공지', '안내', '복지', '보고', '결과', '인터뷰');
  CREATE TYPE "public"."enum_notices_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__notices_v_version_tag" AS ENUM('공지', '안내', '복지', '보고', '결과', '인터뷰');
  CREATE TYPE "public"."enum__notices_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_partners_category" AS ENUM('카페', '외식', '운동', '뷰티', '기타');
  CREATE TYPE "public"."enum_partners_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__partners_v_version_category" AS ENUM('카페', '외식', '운동', '뷰티', '기타');
  CREATE TYPE "public"."enum__partners_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_events_type" AS ENUM('행사', '공모전', '설문조사', '특강', '모집');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_type" AS ENUM('행사', '공모전', '설문조사', '특강', '모집');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_faqs_category" AS ENUM('건의', '제휴', '행사', '총학생회');
  CREATE TYPE "public"."enum_pledges_works_state" AS ENUM('done', 'progress', 'plan', 'none');
  CREATE TYPE "public"."enum_pledges_art" AS ENUM('festival', 'wifi', 'campus', 'reply', 'coupon', 'goods');
  CREATE TYPE "public"."enum__pledges_v_version_works_state" AS ENUM('done', 'progress', 'plan', 'none');
  CREATE TYPE "public"."enum__pledges_v_version_art" AS ENUM('festival', 'wifi', 'campus', 'reply', 'coupon', 'goods');
  CREATE TYPE "public"."enum_bylaws_group" AS ENUM('총학생회', '자치기구와 세칙', '단과대학');
  CREATE TYPE "public"."enum__bylaws_v_version_group" AS ENUM('총학생회', '자치기구와 세칙', '단과대학');
  CREATE TYPE "public"."enum_council_activities_art" AS ENUM('festival', 'wifi', 'campus', 'reply', 'coupon', 'goods');
  CREATE TYPE "public"."enum__council_v_version_activities_art" AS ENUM('festival', 'wifi', 'campus', 'reply', 'coupon', 'goods');
  CREATE TABLE "notices" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag" "enum_notices_tag",
  	"published_at" timestamp(3) with time zone,
  	"body" varchar,
  	"is_minutes" boolean DEFAULT false,
  	"instagram_url" varchar,
  	"external_url" varchar,
  	"edited_by" varchar,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_notices_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "notices_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_notices_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_tag" "enum__notices_v_version_tag",
  	"version_published_at" timestamp(3) with time zone,
  	"version_body" varchar,
  	"version_is_minutes" boolean DEFAULT false,
  	"version_instagram_url" varchar,
  	"version_external_url" varchar,
  	"version_edited_by" varchar,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__notices_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_notices_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "partners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar,
  	"category" "enum_partners_category",
  	"until" timestamp(3) with time zone,
  	"address" varchar,
  	"thumbnail_id" integer,
  	"benefit" varchar,
  	"summary" varchar,
  	"body" varchar,
  	"instagram_url" varchar,
  	"edited_by" varchar,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_partners_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "partners_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_partners_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar,
  	"version_category" "enum__partners_v_version_category",
  	"version_until" timestamp(3) with time zone,
  	"version_address" varchar,
  	"version_thumbnail_id" integer,
  	"version_benefit" varchar,
  	"version_summary" varchar,
  	"version_body" varchar,
  	"version_instagram_url" varchar,
  	"version_edited_by" varchar,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__partners_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_partners_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "events_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "events_winners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"rank" varchar,
  	"name" varchar
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"type" "enum_events_type",
  	"until" timestamp(3) with time zone,
  	"poster_id" integer,
  	"meta" varchar,
  	"notice_id" integer,
  	"description" varchar,
  	"period" varchar,
  	"apply_url" varchar,
  	"info_title" varchar DEFAULT '행사 안내',
  	"note" varchar,
  	"result_title" varchar DEFAULT '결과 발표',
  	"winners_note" varchar,
  	"result_photo_id" integer,
  	"instagram_url" varchar,
  	"edited_by" varchar,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_events_v_version_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v_version_winners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"rank" varchar,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_type" "enum__events_v_version_type",
  	"version_until" timestamp(3) with time zone,
  	"version_poster_id" integer,
  	"version_meta" varchar,
  	"version_notice_id" integer,
  	"version_description" varchar,
  	"version_period" varchar,
  	"version_apply_url" varchar,
  	"version_info_title" varchar DEFAULT '행사 안내',
  	"version_note" varchar,
  	"version_result_title" varchar DEFAULT '결과 발표',
  	"version_winners_note" varchar,
  	"version_result_photo_id" integer,
  	"version_instagram_url" varchar,
  	"version_edited_by" varchar,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "schedules" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"href" varchar,
  	"edited_by" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"question" varchar NOT NULL,
  	"category" "enum_faqs_category" NOT NULL,
  	"answer" varchar NOT NULL,
  	"link_label" varchar,
  	"link_url" varchar,
  	"edited_by" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pledges_works" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"state" "enum_pledges_works_state" NOT NULL,
  	"status" varchar NOT NULL,
  	"note" varchar NOT NULL
  );
  
  CREATE TABLE "pledges_records" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"title" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "pledges" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"art" "enum_pledges_art" NOT NULL,
  	"edited_by" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_pledges_v_version_works" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"state" "enum__pledges_v_version_works_state" NOT NULL,
  	"status" varchar NOT NULL,
  	"note" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pledges_v_version_records" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"title" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pledges_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_art" "enum__pledges_v_version_art" NOT NULL,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "bylaws" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar NOT NULL,
  	"group" "enum_bylaws_group" NOT NULL,
  	"body" varchar NOT NULL,
  	"edited_by" varchar,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_bylaws_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar NOT NULL,
  	"version_group" "enum__bylaws_v_version_group" NOT NULL,
  	"version_body" varchar NOT NULL,
  	"version_edited_by" varchar,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "council_leaders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "council_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"duty" varchar NOT NULL
  );
  
  CREATE TABLE "council_activities_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "council_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"art" "enum_council_activities_art" NOT NULL,
  	"note" varchar NOT NULL
  );
  
  CREATE TABLE "council" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"location" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"hours" varchar,
  	"instagram" varchar NOT NULL,
  	"partner_instagram" varchar NOT NULL,
  	"kakao" varchar NOT NULL,
  	"linktree" varchar NOT NULL,
  	"partner_map" varchar NOT NULL,
  	"bylaws_file_id" integer,
  	"edited_by" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_council_v_version_leaders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_council_v_version_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"duty" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_council_v_version_activities_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_council_v_version_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"art" "enum__council_v_version_activities_art" NOT NULL,
  	"note" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_council_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_location" varchar,
  	"version_phone" varchar,
  	"version_email" varchar,
  	"version_hours" varchar,
  	"version_instagram" varchar NOT NULL,
  	"version_partner_instagram" varchar NOT NULL,
  	"version_kakao" varchar NOT NULL,
  	"version_linktree" varchar NOT NULL,
  	"version_partner_map" varchar NOT NULL,
  	"version_bylaws_file_id" integer,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "notices_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "schedules_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "faqs_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pledges_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "bylaws_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "notices_rels" ADD CONSTRAINT "notices_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."notices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "notices_rels" ADD CONSTRAINT "notices_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_notices_v" ADD CONSTRAINT "_notices_v_parent_id_notices_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."notices"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_notices_v_rels" ADD CONSTRAINT "_notices_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_notices_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_notices_v_rels" ADD CONSTRAINT "_notices_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "partners_rels" ADD CONSTRAINT "partners_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "partners_rels" ADD CONSTRAINT "partners_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_partners_v" ADD CONSTRAINT "_partners_v_parent_id_partners_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."partners"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_partners_v" ADD CONSTRAINT "_partners_v_version_thumbnail_id_media_id_fk" FOREIGN KEY ("version_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_partners_v_rels" ADD CONSTRAINT "_partners_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_partners_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_partners_v_rels" ADD CONSTRAINT "_partners_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_info" ADD CONSTRAINT "events_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_winners" ADD CONSTRAINT "events_winners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_notice_id_notices_id_fk" FOREIGN KEY ("notice_id") REFERENCES "public"."notices"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_result_photo_id_media_id_fk" FOREIGN KEY ("result_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_version_info" ADD CONSTRAINT "_events_v_version_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_winners" ADD CONSTRAINT "_events_v_version_winners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_poster_id_media_id_fk" FOREIGN KEY ("version_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_notice_id_notices_id_fk" FOREIGN KEY ("version_notice_id") REFERENCES "public"."notices"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_result_photo_id_media_id_fk" FOREIGN KEY ("version_result_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pledges_works" ADD CONSTRAINT "pledges_works_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pledges"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pledges_records" ADD CONSTRAINT "pledges_records_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pledges"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pledges_v_version_works" ADD CONSTRAINT "_pledges_v_version_works_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pledges_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pledges_v_version_records" ADD CONSTRAINT "_pledges_v_version_records_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pledges_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pledges_v" ADD CONSTRAINT "_pledges_v_parent_id_pledges_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pledges"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bylaws_v" ADD CONSTRAINT "_bylaws_v_parent_id_bylaws_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."bylaws"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "council_leaders" ADD CONSTRAINT "council_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."council"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "council_departments" ADD CONSTRAINT "council_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."council"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "council_activities_links" ADD CONSTRAINT "council_activities_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."council_activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "council_activities" ADD CONSTRAINT "council_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."council"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "council" ADD CONSTRAINT "council_bylaws_file_id_media_id_fk" FOREIGN KEY ("bylaws_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_council_v_version_leaders" ADD CONSTRAINT "_council_v_version_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_council_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_council_v_version_departments" ADD CONSTRAINT "_council_v_version_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_council_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_council_v_version_activities_links" ADD CONSTRAINT "_council_v_version_activities_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_council_v_version_activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_council_v_version_activities" ADD CONSTRAINT "_council_v_version_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_council_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_council_v" ADD CONSTRAINT "_council_v_version_bylaws_file_id_media_id_fk" FOREIGN KEY ("version_bylaws_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "notices_published_at_idx" ON "notices" USING btree ("published_at");
  CREATE UNIQUE INDEX "notices_slug_idx" ON "notices" USING btree ("slug");
  CREATE INDEX "notices_updated_at_idx" ON "notices" USING btree ("updated_at");
  CREATE INDEX "notices_created_at_idx" ON "notices" USING btree ("created_at");
  CREATE INDEX "notices_deleted_at_idx" ON "notices" USING btree ("deleted_at");
  CREATE INDEX "notices__status_idx" ON "notices" USING btree ("_status");
  CREATE INDEX "notices_rels_order_idx" ON "notices_rels" USING btree ("order");
  CREATE INDEX "notices_rels_parent_idx" ON "notices_rels" USING btree ("parent_id");
  CREATE INDEX "notices_rels_path_idx" ON "notices_rels" USING btree ("path");
  CREATE INDEX "notices_rels_media_id_idx" ON "notices_rels" USING btree ("media_id");
  CREATE INDEX "_notices_v_parent_idx" ON "_notices_v" USING btree ("parent_id");
  CREATE INDEX "_notices_v_version_version_published_at_idx" ON "_notices_v" USING btree ("version_published_at");
  CREATE INDEX "_notices_v_version_version_slug_idx" ON "_notices_v" USING btree ("version_slug");
  CREATE INDEX "_notices_v_version_version_updated_at_idx" ON "_notices_v" USING btree ("version_updated_at");
  CREATE INDEX "_notices_v_version_version_created_at_idx" ON "_notices_v" USING btree ("version_created_at");
  CREATE INDEX "_notices_v_version_version_deleted_at_idx" ON "_notices_v" USING btree ("version_deleted_at");
  CREATE INDEX "_notices_v_version_version__status_idx" ON "_notices_v" USING btree ("version__status");
  CREATE INDEX "_notices_v_created_at_idx" ON "_notices_v" USING btree ("created_at");
  CREATE INDEX "_notices_v_updated_at_idx" ON "_notices_v" USING btree ("updated_at");
  CREATE INDEX "_notices_v_latest_idx" ON "_notices_v" USING btree ("latest");
  CREATE INDEX "_notices_v_rels_order_idx" ON "_notices_v_rels" USING btree ("order");
  CREATE INDEX "_notices_v_rels_parent_idx" ON "_notices_v_rels" USING btree ("parent_id");
  CREATE INDEX "_notices_v_rels_path_idx" ON "_notices_v_rels" USING btree ("path");
  CREATE INDEX "_notices_v_rels_media_id_idx" ON "_notices_v_rels" USING btree ("media_id");
  CREATE INDEX "partners__order_idx" ON "partners" USING btree ("_order");
  CREATE INDEX "partners_until_idx" ON "partners" USING btree ("until");
  CREATE INDEX "partners_thumbnail_idx" ON "partners" USING btree ("thumbnail_id");
  CREATE UNIQUE INDEX "partners_slug_idx" ON "partners" USING btree ("slug");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "partners_deleted_at_idx" ON "partners" USING btree ("deleted_at");
  CREATE INDEX "partners__status_idx" ON "partners" USING btree ("_status");
  CREATE INDEX "partners_rels_order_idx" ON "partners_rels" USING btree ("order");
  CREATE INDEX "partners_rels_parent_idx" ON "partners_rels" USING btree ("parent_id");
  CREATE INDEX "partners_rels_path_idx" ON "partners_rels" USING btree ("path");
  CREATE INDEX "partners_rels_media_id_idx" ON "partners_rels" USING btree ("media_id");
  CREATE INDEX "_partners_v_parent_idx" ON "_partners_v" USING btree ("parent_id");
  CREATE INDEX "_partners_v_version_version__order_idx" ON "_partners_v" USING btree ("version__order");
  CREATE INDEX "_partners_v_version_version_until_idx" ON "_partners_v" USING btree ("version_until");
  CREATE INDEX "_partners_v_version_version_thumbnail_idx" ON "_partners_v" USING btree ("version_thumbnail_id");
  CREATE INDEX "_partners_v_version_version_slug_idx" ON "_partners_v" USING btree ("version_slug");
  CREATE INDEX "_partners_v_version_version_updated_at_idx" ON "_partners_v" USING btree ("version_updated_at");
  CREATE INDEX "_partners_v_version_version_created_at_idx" ON "_partners_v" USING btree ("version_created_at");
  CREATE INDEX "_partners_v_version_version_deleted_at_idx" ON "_partners_v" USING btree ("version_deleted_at");
  CREATE INDEX "_partners_v_version_version__status_idx" ON "_partners_v" USING btree ("version__status");
  CREATE INDEX "_partners_v_created_at_idx" ON "_partners_v" USING btree ("created_at");
  CREATE INDEX "_partners_v_updated_at_idx" ON "_partners_v" USING btree ("updated_at");
  CREATE INDEX "_partners_v_latest_idx" ON "_partners_v" USING btree ("latest");
  CREATE INDEX "_partners_v_rels_order_idx" ON "_partners_v_rels" USING btree ("order");
  CREATE INDEX "_partners_v_rels_parent_idx" ON "_partners_v_rels" USING btree ("parent_id");
  CREATE INDEX "_partners_v_rels_path_idx" ON "_partners_v_rels" USING btree ("path");
  CREATE INDEX "_partners_v_rels_media_id_idx" ON "_partners_v_rels" USING btree ("media_id");
  CREATE INDEX "events_info_order_idx" ON "events_info" USING btree ("_order");
  CREATE INDEX "events_info_parent_id_idx" ON "events_info" USING btree ("_parent_id");
  CREATE INDEX "events_winners_order_idx" ON "events_winners" USING btree ("_order");
  CREATE INDEX "events_winners_parent_id_idx" ON "events_winners" USING btree ("_parent_id");
  CREATE INDEX "events_until_idx" ON "events" USING btree ("until");
  CREATE INDEX "events_poster_idx" ON "events" USING btree ("poster_id");
  CREATE INDEX "events_notice_idx" ON "events" USING btree ("notice_id");
  CREATE INDEX "events_result_photo_idx" ON "events" USING btree ("result_photo_id");
  CREATE UNIQUE INDEX "events_slug_idx" ON "events" USING btree ("slug");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events_deleted_at_idx" ON "events" USING btree ("deleted_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE INDEX "_events_v_version_info_order_idx" ON "_events_v_version_info" USING btree ("_order");
  CREATE INDEX "_events_v_version_info_parent_id_idx" ON "_events_v_version_info" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_winners_order_idx" ON "_events_v_version_winners" USING btree ("_order");
  CREATE INDEX "_events_v_version_winners_parent_id_idx" ON "_events_v_version_winners" USING btree ("_parent_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_until_idx" ON "_events_v" USING btree ("version_until");
  CREATE INDEX "_events_v_version_version_poster_idx" ON "_events_v" USING btree ("version_poster_id");
  CREATE INDEX "_events_v_version_version_notice_idx" ON "_events_v" USING btree ("version_notice_id");
  CREATE INDEX "_events_v_version_version_result_photo_idx" ON "_events_v" USING btree ("version_result_photo_id");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v" USING btree ("version_slug");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version_deleted_at_idx" ON "_events_v" USING btree ("version_deleted_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "schedules_date_idx" ON "schedules" USING btree ("date");
  CREATE INDEX "schedules_updated_at_idx" ON "schedules" USING btree ("updated_at");
  CREATE INDEX "schedules_created_at_idx" ON "schedules" USING btree ("created_at");
  CREATE INDEX "schedules_deleted_at_idx" ON "schedules" USING btree ("deleted_at");
  CREATE INDEX "faqs__order_idx" ON "faqs" USING btree ("_order");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "faqs_deleted_at_idx" ON "faqs" USING btree ("deleted_at");
  CREATE INDEX "pledges_works_order_idx" ON "pledges_works" USING btree ("_order");
  CREATE INDEX "pledges_works_parent_id_idx" ON "pledges_works" USING btree ("_parent_id");
  CREATE INDEX "pledges_records_order_idx" ON "pledges_records" USING btree ("_order");
  CREATE INDEX "pledges_records_parent_id_idx" ON "pledges_records" USING btree ("_parent_id");
  CREATE INDEX "pledges_records_date_idx" ON "pledges_records" USING btree ("date");
  CREATE INDEX "pledges__order_idx" ON "pledges" USING btree ("_order");
  CREATE INDEX "pledges_updated_at_idx" ON "pledges" USING btree ("updated_at");
  CREATE INDEX "pledges_created_at_idx" ON "pledges" USING btree ("created_at");
  CREATE INDEX "pledges_deleted_at_idx" ON "pledges" USING btree ("deleted_at");
  CREATE INDEX "_pledges_v_version_works_order_idx" ON "_pledges_v_version_works" USING btree ("_order");
  CREATE INDEX "_pledges_v_version_works_parent_id_idx" ON "_pledges_v_version_works" USING btree ("_parent_id");
  CREATE INDEX "_pledges_v_version_records_order_idx" ON "_pledges_v_version_records" USING btree ("_order");
  CREATE INDEX "_pledges_v_version_records_parent_id_idx" ON "_pledges_v_version_records" USING btree ("_parent_id");
  CREATE INDEX "_pledges_v_version_records_date_idx" ON "_pledges_v_version_records" USING btree ("date");
  CREATE INDEX "_pledges_v_parent_idx" ON "_pledges_v" USING btree ("parent_id");
  CREATE INDEX "_pledges_v_version_version__order_idx" ON "_pledges_v" USING btree ("version__order");
  CREATE INDEX "_pledges_v_version_version_updated_at_idx" ON "_pledges_v" USING btree ("version_updated_at");
  CREATE INDEX "_pledges_v_version_version_created_at_idx" ON "_pledges_v" USING btree ("version_created_at");
  CREATE INDEX "_pledges_v_version_version_deleted_at_idx" ON "_pledges_v" USING btree ("version_deleted_at");
  CREATE INDEX "_pledges_v_created_at_idx" ON "_pledges_v" USING btree ("created_at");
  CREATE INDEX "_pledges_v_updated_at_idx" ON "_pledges_v" USING btree ("updated_at");
  CREATE INDEX "bylaws__order_idx" ON "bylaws" USING btree ("_order");
  CREATE UNIQUE INDEX "bylaws_slug_idx" ON "bylaws" USING btree ("slug");
  CREATE INDEX "bylaws_updated_at_idx" ON "bylaws" USING btree ("updated_at");
  CREATE INDEX "bylaws_created_at_idx" ON "bylaws" USING btree ("created_at");
  CREATE INDEX "bylaws_deleted_at_idx" ON "bylaws" USING btree ("deleted_at");
  CREATE INDEX "_bylaws_v_parent_idx" ON "_bylaws_v" USING btree ("parent_id");
  CREATE INDEX "_bylaws_v_version_version__order_idx" ON "_bylaws_v" USING btree ("version__order");
  CREATE INDEX "_bylaws_v_version_version_slug_idx" ON "_bylaws_v" USING btree ("version_slug");
  CREATE INDEX "_bylaws_v_version_version_updated_at_idx" ON "_bylaws_v" USING btree ("version_updated_at");
  CREATE INDEX "_bylaws_v_version_version_created_at_idx" ON "_bylaws_v" USING btree ("version_created_at");
  CREATE INDEX "_bylaws_v_version_version_deleted_at_idx" ON "_bylaws_v" USING btree ("version_deleted_at");
  CREATE INDEX "_bylaws_v_created_at_idx" ON "_bylaws_v" USING btree ("created_at");
  CREATE INDEX "_bylaws_v_updated_at_idx" ON "_bylaws_v" USING btree ("updated_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "council_leaders_order_idx" ON "council_leaders" USING btree ("_order");
  CREATE INDEX "council_leaders_parent_id_idx" ON "council_leaders" USING btree ("_parent_id");
  CREATE INDEX "council_departments_order_idx" ON "council_departments" USING btree ("_order");
  CREATE INDEX "council_departments_parent_id_idx" ON "council_departments" USING btree ("_parent_id");
  CREATE INDEX "council_activities_links_order_idx" ON "council_activities_links" USING btree ("_order");
  CREATE INDEX "council_activities_links_parent_id_idx" ON "council_activities_links" USING btree ("_parent_id");
  CREATE INDEX "council_activities_order_idx" ON "council_activities" USING btree ("_order");
  CREATE INDEX "council_activities_parent_id_idx" ON "council_activities" USING btree ("_parent_id");
  CREATE INDEX "council_bylaws_file_idx" ON "council" USING btree ("bylaws_file_id");
  CREATE INDEX "_council_v_version_leaders_order_idx" ON "_council_v_version_leaders" USING btree ("_order");
  CREATE INDEX "_council_v_version_leaders_parent_id_idx" ON "_council_v_version_leaders" USING btree ("_parent_id");
  CREATE INDEX "_council_v_version_departments_order_idx" ON "_council_v_version_departments" USING btree ("_order");
  CREATE INDEX "_council_v_version_departments_parent_id_idx" ON "_council_v_version_departments" USING btree ("_parent_id");
  CREATE INDEX "_council_v_version_activities_links_order_idx" ON "_council_v_version_activities_links" USING btree ("_order");
  CREATE INDEX "_council_v_version_activities_links_parent_id_idx" ON "_council_v_version_activities_links" USING btree ("_parent_id");
  CREATE INDEX "_council_v_version_activities_order_idx" ON "_council_v_version_activities" USING btree ("_order");
  CREATE INDEX "_council_v_version_activities_parent_id_idx" ON "_council_v_version_activities" USING btree ("_parent_id");
  CREATE INDEX "_council_v_version_version_bylaws_file_idx" ON "_council_v" USING btree ("version_bylaws_file_id");
  CREATE INDEX "_council_v_created_at_idx" ON "_council_v" USING btree ("created_at");
  CREATE INDEX "_council_v_updated_at_idx" ON "_council_v" USING btree ("updated_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_notices_fk" FOREIGN KEY ("notices_id") REFERENCES "public"."notices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_schedules_fk" FOREIGN KEY ("schedules_id") REFERENCES "public"."schedules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pledges_fk" FOREIGN KEY ("pledges_id") REFERENCES "public"."pledges"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_bylaws_fk" FOREIGN KEY ("bylaws_id") REFERENCES "public"."bylaws"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_notices_id_idx" ON "payload_locked_documents_rels" USING btree ("notices_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_schedules_id_idx" ON "payload_locked_documents_rels" USING btree ("schedules_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_pledges_id_idx" ON "payload_locked_documents_rels" USING btree ("pledges_id");
  CREATE INDEX "payload_locked_documents_rels_bylaws_id_idx" ON "payload_locked_documents_rels" USING btree ("bylaws_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "notices" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "notices_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_notices_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_notices_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "partners" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "partners_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_partners_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_partners_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_winners" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_version_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_version_winners" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "schedules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pledges_works" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pledges_records" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pledges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pledges_v_version_works" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pledges_v_version_records" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pledges_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bylaws" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bylaws_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "council_leaders" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "council_departments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "council_activities_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "council_activities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "council" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_council_v_version_leaders" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_council_v_version_departments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_council_v_version_activities_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_council_v_version_activities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_council_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "notices" CASCADE;
  DROP TABLE "notices_rels" CASCADE;
  DROP TABLE "_notices_v" CASCADE;
  DROP TABLE "_notices_v_rels" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "partners_rels" CASCADE;
  DROP TABLE "_partners_v" CASCADE;
  DROP TABLE "_partners_v_rels" CASCADE;
  DROP TABLE "events_info" CASCADE;
  DROP TABLE "events_winners" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "_events_v_version_info" CASCADE;
  DROP TABLE "_events_v_version_winners" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "schedules" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "pledges_works" CASCADE;
  DROP TABLE "pledges_records" CASCADE;
  DROP TABLE "pledges" CASCADE;
  DROP TABLE "_pledges_v_version_works" CASCADE;
  DROP TABLE "_pledges_v_version_records" CASCADE;
  DROP TABLE "_pledges_v" CASCADE;
  DROP TABLE "bylaws" CASCADE;
  DROP TABLE "_bylaws_v" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "council_leaders" CASCADE;
  DROP TABLE "council_departments" CASCADE;
  DROP TABLE "council_activities_links" CASCADE;
  DROP TABLE "council_activities" CASCADE;
  DROP TABLE "council" CASCADE;
  DROP TABLE "_council_v_version_leaders" CASCADE;
  DROP TABLE "_council_v_version_departments" CASCADE;
  DROP TABLE "_council_v_version_activities_links" CASCADE;
  DROP TABLE "_council_v_version_activities" CASCADE;
  DROP TABLE "_council_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_notices_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_partners_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_events_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_schedules_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_faqs_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pledges_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_bylaws_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";
  
  DROP INDEX "payload_locked_documents_rels_notices_id_idx";
  DROP INDEX "payload_locked_documents_rels_partners_id_idx";
  DROP INDEX "payload_locked_documents_rels_events_id_idx";
  DROP INDEX "payload_locked_documents_rels_schedules_id_idx";
  DROP INDEX "payload_locked_documents_rels_faqs_id_idx";
  DROP INDEX "payload_locked_documents_rels_pledges_id_idx";
  DROP INDEX "payload_locked_documents_rels_bylaws_id_idx";
  DROP INDEX "payload_locked_documents_rels_media_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "notices_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "partners_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "events_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "schedules_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "faqs_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pledges_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "bylaws_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "media_id";
  DROP TYPE "public"."enum_notices_tag";
  DROP TYPE "public"."enum_notices_status";
  DROP TYPE "public"."enum__notices_v_version_tag";
  DROP TYPE "public"."enum__notices_v_version_status";
  DROP TYPE "public"."enum_partners_category";
  DROP TYPE "public"."enum_partners_status";
  DROP TYPE "public"."enum__partners_v_version_category";
  DROP TYPE "public"."enum__partners_v_version_status";
  DROP TYPE "public"."enum_events_type";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_type";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum_faqs_category";
  DROP TYPE "public"."enum_pledges_works_state";
  DROP TYPE "public"."enum_pledges_art";
  DROP TYPE "public"."enum__pledges_v_version_works_state";
  DROP TYPE "public"."enum__pledges_v_version_art";
  DROP TYPE "public"."enum_bylaws_group";
  DROP TYPE "public"."enum__bylaws_v_version_group";
  DROP TYPE "public"."enum_council_activities_art";
  DROP TYPE "public"."enum__council_v_version_activities_art";`)
}
