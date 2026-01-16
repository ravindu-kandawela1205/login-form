# Login Implementation Documentation

## Approach

Simple OAuth integration using client-side authentication with token storage.

## Google Login Steps

1. **Setup**: Install `@react-oauth/google` package
2. **Provider**: Wrap app with `GoogleOAuthProvider` using client ID from env
3. **Component**: Use `GoogleLogin` component in login form
4. **Token**: Decode JWT token to extract user data
5. **Storage**: Store user data in localStorage for persistence

## GitHub Login Steps

1. **Redirect**: Direct user to GitHub OAuth URL with client ID
2. **Callback**: Handle redirect with authorization code
3. **Server**: Exchange code for access token via backend endpoint
4. **User Data**: Fetch user profile using GitHub API
5. **Storage**: Store user data in localStorage

## Key Files

- `App.tsx`: Main authentication flow
- `login-form.tsx`: OAuth buttons and handlers
- `Dashboard.tsx`: Protected user dashboard
- `server.js`: GitHub OAuth callback handler

## Environment Variables

```
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_secret
```