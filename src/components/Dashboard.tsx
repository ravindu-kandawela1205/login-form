import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface DashboardProps {
  user: any
  onLogout: () => void
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-black">
      <Card className="max-w-md w-full bg-zinc-900 border-zinc-800">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl text-white">Welcome!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 flex flex-col items-center">
          {user.picture && (
            <img src={user.picture} alt="Profile" className="w-24 h-24 rounded-full border-4 border-zinc-700" />
          )}
          <div className="text-center space-y-2">
            <p className="text-xl font-semibold text-white">{user.name}</p>
            <p className="text-sm text-zinc-400">{user.email}</p>
          </div>
          <Button onClick={onLogout} className="w-full bg-white text-black hover:bg-gray-100">Logout</Button>
        </CardContent>
      </Card>
    </div>
  )
}
