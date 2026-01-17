'use server';

import { createServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

/**
 * Adds XP to the current user and logs the activity.
 */
export async function addXP(amount: number, activityType: string, metadata: any = {}) {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error("Not authenticated");

    // 1. Log activity
    await supabase.schema('game').from('activity_log').insert({
        user_id: user.id,
        activity_type: activityType,
        xp_earned: amount,
        metadata
    });

    // 2. Update Progress (Upsert)
    // We first fetch usage to increment, or use a database function for atomicity in real app.
    // For MVP, simplistic read-modify-write is okay but risky for race conditions. 
    // Better: Upsert with default values.

    // Check if progress exists
    const { data: progress } = await supabase.schema('game').from('user_progress').select('*').eq('user_id', user.id).single();

    if (progress) {
        const newXP = (progress.xp_total || 0) + amount;
        // Simple level logic: Level = 1 + floor(XP / 100)
        const newLevel = 1 + Math.floor(newXP / 100);

        await supabase.schema('game').from('user_progress').update({
            xp_total: newXP,
            level: newLevel,
            last_activity_date: new Date().toISOString()
        }).eq('user_id', user.id);
    } else {
        await supabase.schema('game').from('user_progress').insert({
            user_id: user.id,
            xp_total: amount,
            level: 1,
            last_activity_date: new Date().toISOString()
        });
    }

    revalidatePath('/dashboard');
    revalidatePath('/academy');
}

export async function getUserProgress() {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data: progress } = await supabase
        .schema('game')
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id)
        .single();

    return progress;
}
