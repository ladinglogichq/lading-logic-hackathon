import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Input, InputWrapper } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function Settings() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">Settings</h1>

      <Card>
        <CardHeader><h2 className="font-display text-base font-semibold">Supabase Connection</h2></CardHeader>
        <CardContent>
          <InputWrapper>
            <Input label="Supabase URL" placeholder="https://xxxx.supabase.co" helperText="From your Supabase project settings" />
            <Input label="Anon Key" type="password" placeholder="eyJ..." helperText="Public anon key — safe to use in browser" />
            <Button variant="primary" size="sm">Save Connection</Button>
          </InputWrapper>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h2 className="font-display text-base font-semibold">Sanctions API</h2></CardHeader>
        <CardContent>
          <InputWrapper>
            <Input label="OpenSanctions API Key" type="password" placeholder="os_..." />
            <div className="flex gap-2">
              <Button variant="primary" size="sm">Save</Button>
              <Button variant="outline" size="sm">Test Connection</Button>
            </div>
          </InputWrapper>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h2 className="font-display text-base font-semibold">Agent Configuration</h2></CardHeader>
        <CardContent>
          <InputWrapper>
            <Input label="LLM API Key" type="password" placeholder="sk-..." helperText="OpenAI API key for Compliance Agent" />
            <Input label="Vector Store URL" placeholder="https://..." helperText="Pinecone or Weaviate endpoint" />
            <Input label="Solana RPC URL" placeholder="https://api.mainnet-beta.solana.com" />
            <Button variant="primary" size="sm">Save Agent Config</Button>
          </InputWrapper>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h2 className="font-display text-base font-semibold">Notifications</h2></CardHeader>
        <CardContent>
          <InputWrapper>
            <Input label="Alert Email" type="email" placeholder="compliance@yourcompany.com" />
            <Input label="Webhook URL" placeholder="https://hooks.slack.com/..." helperText="Slack or Teams webhook for escalated alerts" />
            <Button variant="primary" size="sm">Save Notifications</Button>
          </InputWrapper>
        </CardContent>
      </Card>
    </div>
  )
}
