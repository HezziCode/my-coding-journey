-- HezziNexus MVP Phase 1: Database Migrations
-- Order:
-- 1. Create admin_config
-- 2. Create escalation_rules
-- 3. Update existing tables for ON DELETE CASCADE

-- 1. admin_config Table
CREATE TABLE IF NOT EXISTS admin_config (
    id SERIAL PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL,
    last_password_change TIMESTAMP DEFAULT NOW(),
    session_timeout_minutes INTEGER DEFAULT 1440,
    failed_login_attempts INTEGER DEFAULT 0,
    is_locked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 2. escalation_rules Table
CREATE TABLE IF NOT EXISTS escalation_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rule_name VARCHAR(255),
    trigger_type VARCHAR(50), -- 'keyword', 'sentiment', 'time'
    trigger_value TEXT,
    action VARCHAR(50), -- 'escalate', 'notify', 'assign'
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Update Constraints for CASCADE DELETION
-- Note: PostgreSQL doesn't allow direct update of constraints. 
-- We drop and recreate them.

DO $$
BEGIN
    -- customer_identifiers
    IF EXISTS (SELECT 1 FROM information_schema.table_constraints WHERE constraint_name = 'customer_identifiers_customer_id_fkey') THEN
        ALTER TABLE customer_identifiers DROP CONSTRAINT customer_identifiers_customer_id_fkey;
    END IF;
    ALTER TABLE customer_identifiers 
    ADD CONSTRAINT customer_identifiers_customer_id_fkey 
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE;

    -- conversations
    IF EXISTS (SELECT 1 FROM information_schema.table_constraints WHERE constraint_name = 'conversations_customer_id_fkey') THEN
        ALTER TABLE conversations DROP CONSTRAINT conversations_customer_id_fkey;
    END IF;
    ALTER TABLE conversations 
    ADD CONSTRAINT conversations_customer_id_fkey 
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE;

    -- messages
    IF EXISTS (SELECT 1 FROM information_schema.table_constraints WHERE constraint_name = 'messages_conversation_id_fkey') THEN
        ALTER TABLE messages DROP CONSTRAINT messages_conversation_id_fkey;
    END IF;
    ALTER TABLE messages 
    ADD CONSTRAINT messages_conversation_id_fkey 
    FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE;

    -- tickets
    IF EXISTS (SELECT 1 FROM information_schema.table_constraints WHERE constraint_name = 'tickets_customer_id_fkey') THEN
        ALTER TABLE tickets DROP CONSTRAINT tickets_customer_id_fkey;
    END IF;
    ALTER TABLE tickets 
    ADD CONSTRAINT tickets_customer_id_fkey 
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE;

    IF EXISTS (SELECT 1 FROM information_schema.table_constraints WHERE constraint_name = 'tickets_conversation_id_fkey') THEN
        ALTER TABLE tickets DROP CONSTRAINT tickets_conversation_id_fkey;
    END IF;
    ALTER TABLE tickets 
    ADD CONSTRAINT tickets_conversation_id_fkey 
    FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE;

END $$;
