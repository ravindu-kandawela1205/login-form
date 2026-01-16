import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GoogleLogin } from '@react-oauth/google'

interface LoginFormProps extends React.ComponentPropsWithoutRef<"div"> {
  onLoginSuccess: (user: any) => void
  error?: string
  onErrorClear?: () => void
}

export function LoginForm({
  className,
  onLoginSuccess,
  error,
  onErrorClear,
  ...props
}: LoginFormProps) {
  const handleGoogleSuccess = (credentialResponse: any) => {
    console.log('Google JWT Token:', credentialResponse.credential)
    document.cookie = `google_token=${credentialResponse.credential}; max-age=3600; path=/`
    const decoded = JSON.parse(atob(credentialResponse.credential.split('.')[1]))
    console.log('Decoded User Data:', decoded)
    localStorage.setItem('user', JSON.stringify(decoded))
    localStorage.setItem('auth_token', credentialResponse.credential)
    onLoginSuccess(decoded)
  }

  const handleGoogleError = () => {
    if (onErrorClear) onErrorClear()
    alert('Google login failed. Please try again.')
  }

  const handleGitHubLogin = (e: React.MouseEvent) => {
    e.preventDefault()
    const clientId = import.meta.env.VITE_GITHUB_CLIENT_ID
    window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=http://localhost:3001/auth/github/callback&scope=user&prompt=consent`
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
              <div className="w-full">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                />
              </div>
              <Button variant="outline" className="w-full flex items-center justify-center gap-2" type="button" onClick={handleGitHubLogin}>
                <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="GitHub" className="w-5 h-5" />
                Sign in with GitHub
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <a href="#" className="underline underline-offset-4">
                Sign up
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
