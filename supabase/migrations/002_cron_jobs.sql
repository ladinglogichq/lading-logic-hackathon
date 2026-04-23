-- Supabase Cron Jobs (pg_cron)
-- Run in SQL Editor after enabling pg_cron extension

select cron.schedule(
  'compliance-extract-daily',
  '0 2 * * *',  -- 2am UTC daily
  $$
  select net.http_post(
    url := current_setting('app.supabase_url') || '/functions/v1/compliance-extract',
    headers := '{"Authorization": "Bearer ' || current_setting('app.service_role_key') || '"}'::jsonb
  );
  $$
);

select cron.schedule(
  'risk-assess-hourly',
  '0 * * * *',  -- every hour
  $$
  select net.http_post(
    url := current_setting('app.supabase_url') || '/functions/v1/risk-assess',
    headers := '{"Authorization": "Bearer ' || current_setting('app.service_role_key') || '"}'::jsonb
  );
  $$
);
