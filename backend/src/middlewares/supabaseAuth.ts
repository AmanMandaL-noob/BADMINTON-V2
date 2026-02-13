import { Request, Response, NextFunction } from 'express';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'https://kqnvuqxdpvidsrpiwlvx.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxbnZ1cXhkcHZpZHNycGl3bHZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkyNzg3MDksImV4cCI6MjA4NDg1NDcwOX0.m-OmQ1oCLRvGs_zL3odQUuYm4o2FzMzFWmVas78QGeQ';

const supabase = createClient(supabaseUrl, supabaseKey);

interface AuthRequest extends Request {
    user?: {
        userId: string;
        email?: string;
    };
}

export const supabaseAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'No authorization token provided' });
        }

        const token = authHeader.substring(7);

        // Verify the JWT token with Supabase
        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (error || !user) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }

        // Attach user info to request
        req.user = {
            userId: user.id,
            email: user.email
        };

        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        return res.status(401).json({ message: 'Authentication failed' });
    }
};
