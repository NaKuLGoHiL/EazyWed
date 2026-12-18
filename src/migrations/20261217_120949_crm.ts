import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`candidates_prefs_marital_status\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`candidates\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`candidates_prefs_marital_status_order_idx\` ON \`candidates_prefs_marital_status\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`candidates_prefs_marital_status_parent_idx\` ON \`candidates_prefs_marital_status\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`candidates_prefs_diet\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`candidates\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`candidates_prefs_diet_order_idx\` ON \`candidates_prefs_diet\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`candidates_prefs_diet_parent_idx\` ON \`candidates_prefs_diet\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`candidates\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`full_name\` text,
  	\`status\` text DEFAULT 'active' NOT NULL,
  	\`registration_id\` integer,
  	\`first_name\` text NOT NULL,
  	\`last_name\` text NOT NULL,
  	\`gender\` text NOT NULL,
  	\`date_of_birth\` text NOT NULL,
  	\`marital_status\` text NOT NULL,
  	\`height\` text,
  	\`diet\` text,
  	\`mother_tongue\` text,
  	\`religion\` text,
  	\`community\` text,
  	\`city\` text,
  	\`country\` text DEFAULT 'India',
  	\`education_level\` text,
  	\`education\` text,
  	\`occupation\` text,
  	\`income\` text,
  	\`about\` text,
  	\`phone\` text,
  	\`contact_name\` text,
  	\`contact_phone\` text,
  	\`biodata_id\` integer,
  	\`prefs_age_min\` numeric,
  	\`prefs_age_max\` numeric,
  	\`prefs_communities\` text,
  	\`prefs_cities\` text,
  	\`prefs_min_education\` text,
  	\`prefs_notes\` text,
  	\`notes\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`registration_id\`) REFERENCES \`registrations\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`biodata_id\`) REFERENCES \`candidate_files\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`candidates_registration_idx\` ON \`candidates\` (\`registration_id\`);`)
  await db.run(sql`CREATE INDEX \`candidates_biodata_idx\` ON \`candidates\` (\`biodata_id\`);`)
  await db.run(sql`CREATE INDEX \`candidates_updated_at_idx\` ON \`candidates\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`candidates_created_at_idx\` ON \`candidates\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`candidates_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`candidate_files_id\` integer,
  	\`candidates_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`candidates\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`candidate_files_id\`) REFERENCES \`candidate_files\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`candidates_id\`) REFERENCES \`candidates\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`candidates_rels_order_idx\` ON \`candidates_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`candidates_rels_parent_idx\` ON \`candidates_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`candidates_rels_path_idx\` ON \`candidates_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`candidates_rels_candidate_files_id_idx\` ON \`candidates_rels\` (\`candidate_files_id\`);`)
  await db.run(sql`CREATE INDEX \`candidates_rels_candidates_id_idx\` ON \`candidates_rels\` (\`candidates_id\`);`)
  await db.run(sql`CREATE TABLE \`candidate_files\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`caption\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_thumb_url\` text,
  	\`sizes_thumb_width\` numeric,
  	\`sizes_thumb_height\` numeric,
  	\`sizes_thumb_mime_type\` text,
  	\`sizes_thumb_filesize\` numeric,
  	\`sizes_thumb_filename\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`candidate_files_updated_at_idx\` ON \`candidate_files\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`candidate_files_created_at_idx\` ON \`candidate_files\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`candidate_files_filename_idx\` ON \`candidate_files\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`candidate_files_sizes_thumb_sizes_thumb_filename_idx\` ON \`candidate_files\` (\`sizes_thumb_filename\`);`)
  await db.run(sql`ALTER TABLE \`registrations\` ADD \`follow_up_at\` text;`)
  await db.run(sql`ALTER TABLE \`registrations\` ADD \`amount_paid\` numeric;`)
  await db.run(sql`ALTER TABLE \`registrations\` ADD \`signed_at\` text;`)
  await db.run(sql`ALTER TABLE \`enquiries\` ADD \`follow_up_at\` text;`)
  await db.run(sql`ALTER TABLE \`enquiries\` ADD \`amount_paid\` numeric;`)
  await db.run(sql`ALTER TABLE \`enquiries\` ADD \`signed_at\` text;`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`candidates_id\` integer REFERENCES candidates(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`candidate_files_id\` integer REFERENCES candidate_files(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_candidates_id_idx\` ON \`payload_locked_documents_rels\` (\`candidates_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_candidate_files_id_idx\` ON \`payload_locked_documents_rels\` (\`candidate_files_id\`);`)
  // Pipeline stages: "In progress" became "Meeting" (select values are plain text in SQLite).
  await db.run(sql`UPDATE \`registrations\` SET \`status\` = 'meeting' WHERE \`status\` = 'in-progress';`)
  await db.run(sql`UPDATE \`enquiries\` SET \`status\` = 'meeting' WHERE \`status\` = 'in-progress';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`UPDATE \`registrations\` SET \`status\` = 'in-progress' WHERE \`status\` IN ('meeting', 'signed');`)
  await db.run(sql`UPDATE \`enquiries\` SET \`status\` = 'in-progress' WHERE \`status\` IN ('meeting', 'signed');`)
  await db.run(sql`DROP TABLE \`candidates_prefs_marital_status\`;`)
  await db.run(sql`DROP TABLE \`candidates_prefs_diet\`;`)
  await db.run(sql`DROP TABLE \`candidates\`;`)
  await db.run(sql`DROP TABLE \`candidates_rels\`;`)
  await db.run(sql`DROP TABLE \`candidate_files\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`services_id\` integer,
  	\`faqs_id\` integer,
  	\`testimonials_id\` integer,
  	\`media_id\` integer,
  	\`posts_id\` integer,
  	\`categories_id\` integer,
  	\`registrations_id\` integer,
  	\`enquiries_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`testimonials_id\`) REFERENCES \`testimonials\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`posts_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`categories_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`registrations_id\`) REFERENCES \`registrations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`enquiries_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "services_id", "faqs_id", "testimonials_id", "media_id", "posts_id", "categories_id", "registrations_id", "enquiries_id", "users_id") SELECT "id", "order", "parent_id", "path", "services_id", "faqs_id", "testimonials_id", "media_id", "posts_id", "categories_id", "registrations_id", "enquiries_id", "users_id" FROM \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_services_id_idx\` ON \`payload_locked_documents_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_faqs_id_idx\` ON \`payload_locked_documents_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_testimonials_id_idx\` ON \`payload_locked_documents_rels\` (\`testimonials_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_posts_id_idx\` ON \`payload_locked_documents_rels\` (\`posts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_categories_id_idx\` ON \`payload_locked_documents_rels\` (\`categories_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_registrations_id_idx\` ON \`payload_locked_documents_rels\` (\`registrations_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_enquiries_id_idx\` ON \`payload_locked_documents_rels\` (\`enquiries_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`ALTER TABLE \`registrations\` DROP COLUMN \`follow_up_at\`;`)
  await db.run(sql`ALTER TABLE \`registrations\` DROP COLUMN \`amount_paid\`;`)
  await db.run(sql`ALTER TABLE \`registrations\` DROP COLUMN \`signed_at\`;`)
  await db.run(sql`ALTER TABLE \`enquiries\` DROP COLUMN \`follow_up_at\`;`)
  await db.run(sql`ALTER TABLE \`enquiries\` DROP COLUMN \`amount_paid\`;`)
  await db.run(sql`ALTER TABLE \`enquiries\` DROP COLUMN \`signed_at\`;`)
}
