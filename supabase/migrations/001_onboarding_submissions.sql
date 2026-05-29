-- Create onboarding_submissions_day4 table (unique name for Sprint Day 4)
CREATE TABLE IF NOT EXISTS onboarding_submissions_day4 (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'received',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index on created_at for faster queries
CREATE INDEX IF NOT EXISTS idx_onboarding_submissions_day4_created_at 
ON onboarding_submissions_day4(created_at DESC);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS idx_onboarding_submissions_day4_status 
ON onboarding_submissions_day4(status);

-- Add comment
COMMENT ON TABLE onboarding_submissions_day4 IS 'Stores B2B onboarding wizard submissions (Sprint Day 4)';
