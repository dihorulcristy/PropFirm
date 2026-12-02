import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        await sql`
      CREATE TABLE IF NOT EXISTS analytics_clicks (
        id SERIAL PRIMARY KEY,
        firm VARCHAR(255) NOT NULL,
        destination TEXT NOT NULL,
        click_timestamp BIGINT NOT NULL,
        ip_address VARCHAR(45),
        user_agent TEXT,
        country VARCHAR(8),
        referrer TEXT,
        visitor_id VARCHAR(32),
        is_bot BOOLEAN,
        source VARCHAR(120),
        landing_page TEXT,
        human_click BOOLEAN
      );
    `;
        return NextResponse.json({ message: 'Database initialized successfully' });
    } catch (error) {
        return NextResponse.json({ error }, { status: 500 });
    }
}
