"use client"

import { useState } from "react"
import { useAuth } from "../../../contexts/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  Divider,
  Alert,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Chip
} from "@mui/material"
import {
  Visibility,
  VisibilityOff,
  Google,
  Facebook,
  Palette,
  TrendingUp,
  People
} from "@mui/icons-material"

export default function SignIn() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      await login(email, password)
      router.push("/")
    } catch (error) {
      setError(error.response?.data?.error || "Invalid email or password")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)
          `,
        }}
      />

      <Container maxWidth="lg" sx={{ display: "flex", alignItems: "center", py: 2, position: "relative", zIndex: 1 }}>
        <Grid container spacing={0} sx={{ height: "100vh", maxHeight: "800px" }}>
          
          {/* Left Side - Branding */}
          <Grid item xs={12} md={7} sx={{ display: "flex", flexDirection: "column", justifyContent: "center", p: 4 }}>
            <Box sx={{ color: "white", mb: 4 }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    background: "linear-gradient(45deg, #FF6B6B, #4ECDC4)",
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                    boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
                  }}
                >
                  <Typography variant="h4" sx={{ fontWeight: "bold", color: "white" }}>
                    M
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                  MindDo
                </Typography>
              </Box>
              
              <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2, lineHeight: 1.2 }}>
                Welcome Back to Your
                <Box component="span" sx={{ 
                  background: "linear-gradient(45deg, #FFD93D, #FF6B6B)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "block"
                }}>
                  Creative Universe
                </Box>
              </Typography>
              
              <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                Join thousands of creators sharing, selling, and learning together
              </Typography>

              {/* Feature highlights */}
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <CardContent sx={{ textAlign: "center", py: 2 }}>
                      <Palette sx={{ fontSize: 40, color: "#FFD93D", mb: 1 }} />
                      <Typography variant="h6" sx={{ color: "white", fontWeight: "bold" }}>10K+</Typography>
                      <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>Artists</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <CardContent sx={{ textAlign: "center", py: 2 }}>
                      <TrendingUp sx={{ fontSize: 40, color: "#4ECDC4", mb: 1 }} />
                      <Typography variant="h6" sx={{ color: "white", fontWeight: "bold" }}>$2M+</Typography>
                      <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>Earned</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <CardContent sx={{ textAlign: "center", py: 2 }}>
                      <People sx={{ fontSize: 40, color: "#FF6B6B", mb: 1 }} />
                      <Typography variant="h6" sx={{ color: "white", fontWeight: "bold" }}>50K+</Typography>
                      <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>Community</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Right Side - Login Form */}
          <Grid item xs={12} md={5} sx={{ display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
            <Paper
              elevation={24}
              sx={{
                p: 4,
                width: "100%",
                maxWidth: 400,
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(20px)",
                borderRadius: 4,
                border: "1px solid rgba(255, 255, 255, 0.3)"
              }}
            >
              <Box sx={{ textAlign: "center", mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1, color: "#2D3748" }}>
                  Sign In
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Continue your creative journey
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
                <TextField
                  fullWidth
                  type="email"
                  label="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  sx={{ mb: 2 }}
                  variant="outlined"
                />

                <TextField
                  fullWidth
                  type={showPassword ? "text" : "password"}
                  label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  sx={{ mb: 2 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                  <FormControlLabel
                    control={<Checkbox size="small" />}
                    label="Remember me"
                    sx={{ "& .MuiFormControlLabel-label": { fontSize: "0.875rem" } }}
                  />
                  <Link href="/auth/forgot-password" style={{ textDecoration: "none" }}>
                    <Typography variant="body2" color="primary" sx={{ fontWeight: 500 }}>
                      Forgot password?
                    </Typography>
                  </Link>
                </Box>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isLoading || !email || !password}
                  sx={{
                    py: 1.5,
                    mb: 2,
                    background: "linear-gradient(45deg, #667eea, #764ba2)",
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize: "1rem",
                    fontWeight: "bold",
                    boxShadow: "0 4px 20px rgba(102, 126, 234, 0.4)",
                    "&:hover": {
                      background: "linear-gradient(45deg, #5a6fd8, #6a4190)",
                      boxShadow: "0 6px 25px rgba(102, 126, 234, 0.6)",
                    }
                  }}
                >
                  {isLoading ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </Box>

              <Divider sx={{ mb: 3 }}>
                <Chip label="Or continue with" size="small" />
              </Divider>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Google />}
                    sx={{
                      py: 1.2,
                      borderColor: "#dadce0",
                      color: "#3c4043",
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "#f8f9fa",
                        borderColor: "#dadce0"
                      }
                    }}
                  >
                    Google
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<Facebook />}
                    sx={{
                      py: 1.2,
                      backgroundColor: "#1877F2",
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "#166FE5"
                      }
                    }}
                  >
                    Facebook
                  </Button>
                </Grid>
              </Grid>

              <Box sx={{ textAlign: "center" }}>
                <Typography variant="body2" color="text.secondary">
                  New to MindDo?{" "}
                  <Link href="/auth/signup" style={{ textDecoration: "none" }}>
                    <Typography component="span" color="primary" sx={{ fontWeight: 600 }}>
                      Create account
                    </Typography>
                  </Link>
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}