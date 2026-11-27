CREATE TABLE "Authors" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Authors_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "WorkAuthors" (
	"work_id" bigint NOT NULL,
	"author_id" bigint NOT NULL,
	"role" varchar(50),
	CONSTRAINT "WorkAuthors_work_id_author_id_pk" PRIMARY KEY("work_id","author_id")
);
--> statement-breakpoint
CREATE TABLE "Works" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Works_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"title" varchar(255) NOT NULL,
	"cover_url" text NOT NULL,
	"thumbnail_url" text NOT NULL,
	"serialization_start" date,
	"serialization_end" date,
	"score" numeric(3, 2)
);
--> statement-breakpoint
ALTER TABLE "WorkAuthors" ADD CONSTRAINT "WorkAuthors_work_id_Works_id_fk" FOREIGN KEY ("work_id") REFERENCES "public"."Works"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "WorkAuthors" ADD CONSTRAINT "WorkAuthors_author_id_Authors_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."Authors"("id") ON DELETE cascade ON UPDATE no action;