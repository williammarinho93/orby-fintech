import { AppLayout } from '../components/orby/AppLayout';
import { Button } from '../components/orby/Button';
import { Input } from '../components/orby/Input';
import { Card } from '../components/orby/Card';
import { ProgressBar } from '../components/orby/ProgressBar';
import { useState } from 'react';

export function DesignSystem() {
  const [inputValue, setInputValue] = useState('');
  const [errorInput, setErrorInput] = useState('');

  return (
    <AppLayout showNav={false}>
      <div className="py-6 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">Orby Design System</h1>
          <p className="text-muted-foreground">Component library and style guide</p>
        </div>

        {/* Colors */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Colors</h2>
          <div className="grid grid-cols-2 gap-4">
            <Card padding="md">
              <div className="w-full h-16 bg-[#2D6CDF] rounded-xl mb-2" />
              <p className="font-semibold text-foreground">Primary</p>
              <p className="text-sm text-muted-foreground">#2D6CDF</p>
            </Card>
            <Card padding="md">
              <div className="w-full h-16 bg-[#6C63FF] rounded-xl mb-2" />
              <p className="font-semibold text-foreground">Secondary</p>
              <p className="text-sm text-muted-foreground">#6C63FF</p>
            </Card>
            <Card padding="md">
              <div className="w-full h-16 bg-[#00C48C] rounded-xl mb-2" />
              <p className="font-semibold text-foreground">Accent</p>
              <p className="text-sm text-muted-foreground">#00C48C</p>
            </Card>
            <Card padding="md">
              <div className="w-full h-16 bg-[#F5F7FB] rounded-xl mb-2 border border-[#E0E3EB]" />
              <p className="font-semibold text-foreground">Background</p>
              <p className="text-sm text-muted-foreground">#F5F7FB</p>
            </Card>
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Typography</h2>
          <Card>
            <div className="space-y-4">
              <div>
                <h1>Heading 1 - 24px Semibold</h1>
                <p className="text-sm text-muted-foreground">Inter, 24px, 600 weight</p>
              </div>
              <div>
                <p className="text-base">Body Text - 16px Regular</p>
                <p className="text-sm text-muted-foreground">Inter, 16px, 400 weight</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Buttons</h2>
          <Card>
            <div className="space-y-3">
              <Button variant="primary" fullWidth>Primary Button</Button>
              <Button variant="secondary" fullWidth>Secondary Button</Button>
              <Button variant="outline" fullWidth>Outline Button</Button>
              <Button variant="primary" fullWidth disabled>Disabled Button</Button>
            </div>
          </Card>
        </section>

        {/* Inputs */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Inputs</h2>
          <Card>
            <div className="space-y-4">
              <Input
                label="Default Input"
                placeholder="Enter text..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <Input
                label="Focused Input"
                placeholder="Click to focus"
                helperText="This is helper text"
              />
              <Input
                label="Error Input"
                placeholder="Error state"
                value={errorInput}
                onChange={(e) => setErrorInput(e.target.value)}
                error="This field has an error"
              />
              <Input
                label="Disabled Input"
                placeholder="Disabled"
                disabled
              />
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Cards</h2>
          <div className="space-y-3">
            <Card padding="sm">
              <p className="font-semibold">Small Padding Card</p>
              <p className="text-sm text-muted-foreground">padding: 16px</p>
            </Card>
            <Card padding="md">
              <p className="font-semibold">Medium Padding Card</p>
              <p className="text-sm text-muted-foreground">padding: 24px</p>
            </Card>
            <Card padding="lg">
              <p className="font-semibold">Large Padding Card</p>
              <p className="text-sm text-muted-foreground">padding: 32px</p>
            </Card>
          </div>
        </section>

        {/* Progress Bars */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Progress Bars</h2>
          <Card>
            <div className="space-y-6">
              <ProgressBar value={75} color="primary" label="Primary Progress" showPercentage />
              <ProgressBar value={50} color="secondary" label="Secondary Progress" showPercentage />
              <ProgressBar value={90} color="accent" label="Accent Progress" showPercentage />
            </div>
          </Card>
        </section>

        {/* Spacing */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">8pt Grid System</h2>
          <Card>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-[#2D6CDF]" />
                <span className="text-sm">8px (0.5rem)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 bg-[#2D6CDF]" />
                <span className="text-sm">16px (1rem)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-[#2D6CDF]" />
                <span className="text-sm">24px (1.5rem)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-[#2D6CDF]" />
                <span className="text-sm">32px (2rem)</span>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </AppLayout>
  );
}
