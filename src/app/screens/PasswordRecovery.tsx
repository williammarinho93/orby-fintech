import { useState } from 'react';
import { Link } from 'react-router';
import { AppLayout } from '../components/orby/AppLayout';
import { Input } from '../components/orby/Input';
import { Button } from '../components/orby/Button';
import { Mail, ArrowLeft } from 'lucide-react';

export function PasswordRecovery() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AppLayout showNav={false}>
      <div className="py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-[#2D6CDF] font-medium mb-8 hover:underline">
          <ArrowLeft className="w-5 h-5" />
          Back to login
        </Link>

        {!submitted ? (
          <>
            <div className="mb-8">
              <h1 className="text-2xl font-semibold text-foreground mb-2">Reset password</h1>
              <p className="text-muted-foreground">Enter your email to receive a reset link</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <Mail className="absolute left-4 top-[46px] w-5 h-5 text-muted-foreground" />
                <Input
                  label="Email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12"
                  required
                />
              </div>

              <Button type="submit" variant="primary" fullWidth>
                Send Reset Link
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-[#00C48C] rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-semibold text-foreground mb-2">Check your email</h1>
            <p className="text-muted-foreground mb-8">
              We've sent a password reset link to<br />
              <span className="font-semibold text-foreground">{email}</span>
            </p>
            <Link to="/">
              <Button variant="primary" fullWidth>
                Back to Login
              </Button>
            </Link>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
