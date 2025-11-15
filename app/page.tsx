'use client';

import { useState } from 'react';
import Button from '@/components/Button';

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Reusable Button Component
          </h1>
          <p className="text-gray-600">
            Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 space-y-10">
          {/* Variants Section */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Variants</h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success">Success</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </section>

          {/* Sizes Section */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Sizes</h2>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </section>

          {/* States Section */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">States</h2>
            <div className="flex flex-wrap gap-4">
              <Button onClick={handleClick} loading={loading}>
                {loading ? 'Loading...' : 'Click me'}
              </Button>
              <Button disabled>Disabled</Button>
              <Button variant="success" loading>
                Loading
              </Button>
            </div>
          </section>

          {/* Full Width Section */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Full Width</h2>
            <Button variant="primary" fullWidth>
              Full Width Button
            </Button>
          </section>

          {/* Combined Examples */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Combined Examples</h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="danger" size="sm">
                Delete
              </Button>
              <Button variant="success" size="lg">
                Save Changes
              </Button>
              <Button variant="outline" size="md">
                Cancel
              </Button>
            </div>
          </section>

          {/* Usage Example */}
          <section className="border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Usage Example</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <pre className="text-sm text-gray-800 overflow-x-auto">
{`import Button from '@/components/Button';

<Button
  variant="primary"
  size="md"
  onClick={() => console.log('clicked')}
>
  Click Me
</Button>`}
              </pre>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
