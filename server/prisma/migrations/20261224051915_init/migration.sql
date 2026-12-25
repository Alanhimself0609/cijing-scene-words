-- CreateEnum
CREATE TYPE "CommercialStatus" AS ENUM ('approved', 'pending', 'restricted');

-- CreateEnum
CREATE TYPE "ReviewStatus" AS ENUM ('pending', 'approved', 'rejected');

-- CreateEnum
CREATE TYPE "TagSource" AS ENUM ('ecdict', 'frequency_rule', 'manual');

-- CreateEnum
CREATE TYPE "SenseType" AS ENUM ('literal', 'extended', 'figurative', 'technical');

-- CreateTable
CREATE TABLE "data_sources" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "repo_url" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "license" TEXT NOT NULL,
    "license_url" TEXT,
    "original_author" TEXT NOT NULL,
    "data_origin" TEXT NOT NULL,
    "commercial_status" "CommercialStatus" NOT NULL,
    "attribution" TEXT NOT NULL,
    "fields_used" TEXT[],
    "imported_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "notes" TEXT,

    CONSTRAINT "data_sources_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "words" (
    "id" TEXT NOT NULL,
    "word" TEXT NOT NULL,
    "lemma" TEXT NOT NULL,
    "phonetic_uk" TEXT,
    "phonetic_us" TEXT,
    "frequency" INTEGER,
    "frequency_source" TEXT,
    "difficulty" INTEGER,
    "pos_list" TEXT[],
    "trans_raw" TEXT,
    "def_raw" TEXT,
    "source_id" TEXT NOT NULL,
    "review_status" "ReviewStatus" NOT NULL DEFAULT 'pending',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "words_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_senses" (
    "id" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "pos" TEXT NOT NULL,
    "definition_en" TEXT,
    "gloss_zh" TEXT,
    "sense_type" "SenseType" NOT NULL DEFAULT 'literal',
    "sense_rank" INTEGER NOT NULL,
    "relations" JSONB,
    "synset_id" TEXT,
    "lex_file" TEXT,
    "examples" JSONB,
    "source_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_senses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_forms" (
    "id" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "past" TEXT,
    "past_participle" TEXT,
    "present_participle" TEXT,
    "third_person" TEXT,
    "plural" TEXT,
    "comparative" TEXT,
    "superlative" TEXT,
    "other" JSONB,
    "source_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_forms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "exam_categories" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name_zh" TEXT NOT NULL,
    "name_en" TEXT NOT NULL,
    "level" INTEGER NOT NULL,
    "has_verified_list" BOOLEAN NOT NULL DEFAULT false,
    "has_real_frequency" BOOLEAN NOT NULL DEFAULT false,
    "note" TEXT,

    CONSTRAINT "exam_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_exam_tags" (
    "id" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "exam_id" TEXT NOT NULL,
    "tag_source" "TagSource" NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "exam_frequency" INTEGER,
    "frequency_scope" TEXT,
    "source_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_exam_tags_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scene_categories" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name_zh" TEXT NOT NULL,
    "name_en" TEXT NOT NULL,
    "group_slug" TEXT NOT NULL,
    "group_name_zh" TEXT NOT NULL,
    "keywords" TEXT[],
    "description" TEXT NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "source_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "scene_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_scene_relations" (
    "id" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "sense_id" TEXT,
    "scene_id" TEXT NOT NULL,
    "relevance" INTEGER NOT NULL,
    "visual_score" INTEGER NOT NULL,
    "drawable" TEXT,
    "weight" DOUBLE PRECISION NOT NULL DEFAULT 1,
    "curated_note" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_scene_relations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "learning_records" (
    "id" TEXT NOT NULL,
    "user_key" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "sense_key" TEXT NOT NULL DEFAULT '',
    "sense_id" TEXT,
    "stage" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'learning',
    "reviews" INTEGER NOT NULL DEFAULT 0,
    "last_rated_at" TIMESTAMP(3),
    "due_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "learning_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recommendation_logs" (
    "id" TEXT NOT NULL,
    "user_key" TEXT NOT NULL,
    "scene_id" TEXT NOT NULL,
    "exam_slugs" TEXT[],
    "word_ids" TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "recommendation_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scene_import_reports" (
    "id" TEXT NOT NULL,
    "scene_slug" TEXT NOT NULL,
    "curated_count" INTEGER NOT NULL,
    "inserted_count" INTEGER NOT NULL,
    "missing_count" INTEGER NOT NULL,
    "coverage" TEXT NOT NULL,
    "gaps" JSONB NOT NULL,
    "imported_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "scene_import_reports_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "words_lemma_key" ON "words"("lemma");

-- CreateIndex
CREATE INDEX "words_frequency_idx" ON "words"("frequency");

-- CreateIndex
CREATE INDEX "words_review_status_idx" ON "words"("review_status");

-- CreateIndex
CREATE INDEX "word_senses_word_id_sense_rank_idx" ON "word_senses"("word_id", "sense_rank");

-- CreateIndex
CREATE UNIQUE INDEX "word_senses_word_id_synset_id_key" ON "word_senses"("word_id", "synset_id");

-- CreateIndex
CREATE UNIQUE INDEX "word_forms_word_id_key" ON "word_forms"("word_id");

-- CreateIndex
CREATE UNIQUE INDEX "exam_categories_slug_key" ON "exam_categories"("slug");

-- CreateIndex
CREATE INDEX "word_exam_tags_exam_id_verified_idx" ON "word_exam_tags"("exam_id", "verified");

-- CreateIndex
CREATE UNIQUE INDEX "word_exam_tags_word_id_exam_id_tag_source_key" ON "word_exam_tags"("word_id", "exam_id", "tag_source");

-- CreateIndex
CREATE UNIQUE INDEX "scene_categories_slug_key" ON "scene_categories"("slug");

-- CreateIndex
CREATE INDEX "word_scene_relations_scene_id_relevance_idx" ON "word_scene_relations"("scene_id", "relevance");

-- CreateIndex
CREATE UNIQUE INDEX "word_scene_relations_word_id_scene_id_key" ON "word_scene_relations"("word_id", "scene_id");

-- CreateIndex
CREATE INDEX "learning_records_user_key_stage_idx" ON "learning_records"("user_key", "stage");

-- CreateIndex
CREATE UNIQUE INDEX "learning_records_user_key_word_id_sense_key_key" ON "learning_records"("user_key", "word_id", "sense_key");

-- CreateIndex
CREATE INDEX "recommendation_logs_user_key_scene_id_created_at_idx" ON "recommendation_logs"("user_key", "scene_id", "created_at");

-- CreateIndex
CREATE INDEX "scene_import_reports_scene_slug_imported_at_idx" ON "scene_import_reports"("scene_slug", "imported_at");

-- AddForeignKey
ALTER TABLE "words" ADD CONSTRAINT "words_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "data_sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_senses" ADD CONSTRAINT "word_senses_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_senses" ADD CONSTRAINT "word_senses_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "data_sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_forms" ADD CONSTRAINT "word_forms_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_forms" ADD CONSTRAINT "word_forms_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "data_sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_exam_tags" ADD CONSTRAINT "word_exam_tags_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_exam_tags" ADD CONSTRAINT "word_exam_tags_exam_id_fkey" FOREIGN KEY ("exam_id") REFERENCES "exam_categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_exam_tags" ADD CONSTRAINT "word_exam_tags_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "data_sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scene_categories" ADD CONSTRAINT "scene_categories_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "data_sources"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_scene_relations" ADD CONSTRAINT "word_scene_relations_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_scene_relations" ADD CONSTRAINT "word_scene_relations_sense_id_fkey" FOREIGN KEY ("sense_id") REFERENCES "word_senses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_scene_relations" ADD CONSTRAINT "word_scene_relations_scene_id_fkey" FOREIGN KEY ("scene_id") REFERENCES "scene_categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learning_records" ADD CONSTRAINT "learning_records_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learning_records" ADD CONSTRAINT "learning_records_sense_id_fkey" FOREIGN KEY ("sense_id") REFERENCES "word_senses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommendation_logs" ADD CONSTRAINT "recommendation_logs_scene_id_fkey" FOREIGN KEY ("scene_id") REFERENCES "scene_categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;
