import { randomUUID } from "node:crypto";
import { neon } from "@neondatabase/serverless";

type ReviewRecord = {
  id: string;
  name: string;
  comment: string;
  rating: string;
  isApproved: boolean;
};

const DATABASE_PROTOCOLS = new Set(["postgres:", "postgresql:"]);

function getDatabaseUrl() {
  const value = process.env.DATABASE_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    return DATABASE_PROTOCOLS.has(url.protocol) && url.hostname ? value : null;
  } catch {
    return null;
  }
}

function getSql() {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) throw new Error("Database is not configured");
  return neon(databaseUrl);
}

function toReview(value: unknown): ReviewRecord {
  const row = value as Record<string, unknown>;
  return {
    id: String(row.id),
    name: String(row.name),
    comment: String(row.comment),
    rating: String(row.rating),
    isApproved: row.isApproved === true,
  };
}

export function hasDatabaseConfiguration() {
  return getDatabaseUrl() !== null;
}

export async function listReviews() {
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, comment, rating, is_approved AS "isApproved"
    FROM clinic_reviews
    ORDER BY sort_order ASC
  `;
  return rows.map(toReview);
}

export async function createReview(input: {
  name: string;
  comment: string;
  rating: number;
}) {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO clinic_reviews (id, name, comment, rating, is_approved)
    VALUES (${randomUUID()}, ${input.name}, ${input.comment}, ${input.rating}, FALSE)
    RETURNING id, name, comment, rating, is_approved AS "isApproved"
  `;
  return rows.length === 1 ? toReview(rows[0]) : null;
}

export async function approveReview(id: string) {
  const sql = getSql();
  const rows = await sql`
    UPDATE clinic_reviews
    SET is_approved = TRUE, updated_at = NOW()
    WHERE id = ${id}
    RETURNING id, name, comment, rating, is_approved AS "isApproved"
  `;
  return rows.length === 1 ? toReview(rows[0]) : null;
}

export async function deleteReview(id: string) {
  const sql = getSql();
  const rows = await sql`
    DELETE FROM clinic_reviews
    WHERE id = ${id}
    RETURNING id
  `;
  return rows.length === 1;
}
