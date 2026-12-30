import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_minutes_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__minutes_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "minutes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"date" timestamp(3) with time zone,
  	"body" varchar,
  	"edited_by" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_minutes_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "minutes_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_minutes_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_date" timestamp(3) with time zone,
  	"version_body" varchar,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__minutes_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_minutes_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "minutes_id" integer;
  ALTER TABLE "minutes_rels" ADD CONSTRAINT "minutes_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."minutes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "minutes_rels" ADD CONSTRAINT "minutes_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_minutes_v" ADD CONSTRAINT "_minutes_v_parent_id_minutes_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."minutes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_minutes_v_rels" ADD CONSTRAINT "_minutes_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_minutes_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_minutes_v_rels" ADD CONSTRAINT "_minutes_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "minutes_date_idx" ON "minutes" USING btree ("date");
  CREATE INDEX "minutes_updated_at_idx" ON "minutes" USING btree ("updated_at");
  CREATE INDEX "minutes_created_at_idx" ON "minutes" USING btree ("created_at");
  CREATE INDEX "minutes_deleted_at_idx" ON "minutes" USING btree ("deleted_at");
  CREATE INDEX "minutes__status_idx" ON "minutes" USING btree ("_status");
  CREATE INDEX "minutes_rels_order_idx" ON "minutes_rels" USING btree ("order");
  CREATE INDEX "minutes_rels_parent_idx" ON "minutes_rels" USING btree ("parent_id");
  CREATE INDEX "minutes_rels_path_idx" ON "minutes_rels" USING btree ("path");
  CREATE INDEX "minutes_rels_media_id_idx" ON "minutes_rels" USING btree ("media_id");
  CREATE INDEX "_minutes_v_parent_idx" ON "_minutes_v" USING btree ("parent_id");
  CREATE INDEX "_minutes_v_version_version_date_idx" ON "_minutes_v" USING btree ("version_date");
  CREATE INDEX "_minutes_v_version_version_updated_at_idx" ON "_minutes_v" USING btree ("version_updated_at");
  CREATE INDEX "_minutes_v_version_version_created_at_idx" ON "_minutes_v" USING btree ("version_created_at");
  CREATE INDEX "_minutes_v_version_version_deleted_at_idx" ON "_minutes_v" USING btree ("version_deleted_at");
  CREATE INDEX "_minutes_v_version_version__status_idx" ON "_minutes_v" USING btree ("version__status");
  CREATE INDEX "_minutes_v_created_at_idx" ON "_minutes_v" USING btree ("created_at");
  CREATE INDEX "_minutes_v_updated_at_idx" ON "_minutes_v" USING btree ("updated_at");
  CREATE INDEX "_minutes_v_latest_idx" ON "_minutes_v" USING btree ("latest");
  CREATE INDEX "_minutes_v_rels_order_idx" ON "_minutes_v_rels" USING btree ("order");
  CREATE INDEX "_minutes_v_rels_parent_idx" ON "_minutes_v_rels" USING btree ("parent_id");
  CREATE INDEX "_minutes_v_rels_path_idx" ON "_minutes_v_rels" USING btree ("path");
  CREATE INDEX "_minutes_v_rels_media_id_idx" ON "_minutes_v_rels" USING btree ("media_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_minutes_fk" FOREIGN KEY ("minutes_id") REFERENCES "public"."minutes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_minutes_id_idx" ON "payload_locked_documents_rels" USING btree ("minutes_id");
  ALTER TABLE "notices" DROP COLUMN "is_minutes";
  ALTER TABLE "_notices_v" DROP COLUMN "version_is_minutes";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "minutes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "minutes_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_minutes_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_minutes_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "minutes" CASCADE;
  DROP TABLE "minutes_rels" CASCADE;
  DROP TABLE "_minutes_v" CASCADE;
  DROP TABLE "_minutes_v_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_minutes_fk";
  
  DROP INDEX "payload_locked_documents_rels_minutes_id_idx";
  ALTER TABLE "notices" ADD COLUMN "is_minutes" boolean DEFAULT false;
  ALTER TABLE "_notices_v" ADD COLUMN "version_is_minutes" boolean DEFAULT false;
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "minutes_id";
  DROP TYPE "public"."enum_minutes_status";
  DROP TYPE "public"."enum__minutes_v_version_status";`)
}
