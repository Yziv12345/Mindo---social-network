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
  Divider,
  Alert,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Chip,
  LinearProgress
} from "@mui/material"
import {
  Visibility,
  VisibilityOff,
  Google,
  Facebook,
  Palette,
  School,
  MonetizationOn,
  CheckCircle
} from "@mui/icons-material"

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  
  const { signup } = useAuth()
  const router = useRouter()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }))
    }
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.username.trim()) newErrors.username = "Username is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid"
    if (!formData.password) newErrors.password = "Password is required"
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match"
    }
    
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)
    
    try {
      await signup({
        name: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password
      })
      router.push("/")
    } catch (error) {
      setErrors({ 
        general: error.message || "An error occurred during signup" 
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getPasswordStrength = () => {
    const password = formData.password
    if (!password) return { strength: 0, label: "", color: "error" }
    
    let strength = 0
    if (password.length >= 6) strength += 25
    if (password.length >= 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[0-9]/.test(password)) strength += 25
    
    if (strength <= 25) return { strength, label: "Weak", color: "error" }
    if (strength <= 50) return { strength, label: "Fair", color: "warning" }
    if (strength <= 75) return { strength, label: "Good", color: "info" }
    return { strength, label: "Strong", color: "success" }
  }

  const passwordStrength = getPasswordStrength()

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
        <Grid container spacing={0} sx={{ height: "100vh", maxHeight: "900px" }}>
          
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
                Join the Creative
                <Box component="span" sx={{ 
                  background: "linear-gradient(45deg, #FFD93D, #FF6B6B)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "block"
                }}>
                  Revolution
                </Box>
              </Typography>
              
              <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                Start selling your art, teaching courses, and building your creative community
              </Typography>

              {/* Feature highlights */}
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <CardContent sx={{ textAlign: "center", py: 2 }}>
                      <Palette sx={{ fontSize: 40, color: "#FFD93D", mb: 1 }} />
                      <Typography variant="body2" sx={{ color: "white", fontWeight: "bold" }}>Showcase Art</Typography>
                      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.8)" }}>Sell your creations</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <CardContent sx={{ textAlign: "center", py: 2 }}>
                      <School sx={{ fontSize: 40, color: "#4ECDC4", mb: 1 }} />
                      <Typography variant="body2" sx={{ color: "white", fontWeight: "bold" }}>Teach Courses</Typography>
                      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.8)" }}>Share your skills</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <CardContent sx={{ textAlign: "center", py: 2 }}>
                      <MonetizationOn sx={{ fontSize: 40, color: "#FF6B6B", mb: 1 }} />
                      <Typography variant="body2" sx={{ color: "white", fontWeight: "bold" }}>Earn Money</Typography>
                      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.8)" }}>Monetize creativity</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Right Side - Signup Form */}
          <Grid item xs={12} md={5} sx={{ display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
            <Paper
              elevation={24}
              sx={{
                p: 4,
                width: "100%",
                maxWidth: 450,
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(20px)",
                borderRadius: 4,
                border: "1px solid rgba(255, 255, 255, 0.3)",
                maxHeight: "85vh",
                overflowY: "auto"
              }}
            >
              <Box sx={{ textAlign: "center", mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1, color: "#2D3748" }}>
                  Create Account
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Start your creative journey today
                </Typography>
              </Box>
            
            {/* Social Signup */}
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

              <Divider sx={{ mb: 3 }}>
                <Chip label="Or create with email" size="small" />
              </Divider>

            {errors.general && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                {errors.general}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={2} sx={{ mb: 2 }}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                    name="name"
                      label="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                      error={!!errors.name}
                      helperText={errors.name}
                    autoComplete="name"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                    name="username"
                      label="Username"
                    value={formData.username}
                    onChange={handleChange}
                      error={!!errors.username}
                      helperText={errors.username}
                    autoComplete="username"
                      size="small"
                    />
                  </Grid>
                </Grid>

                <TextField
                  fullWidth
                  name="email"
                  type="email"
                  label="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  autoComplete="email"
                  sx={{ mb: 2 }}
                  size="small"
                />

                <Grid container spacing={2} sx={{ mb: 2 }}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      name="password"
                      type={showPassword ? "text" : "password"}
                      label="Password"
                      value={formData.password}
                      onChange={handleChange}
                      error={!!errors.password}
                      helperText={errors.password}
                      autoComplete="new-password"
                      size="small"
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                              size="small"
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      name="confirmPassword"
                    type="password"
                      label="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                      error={!!errors.confirmPassword}
                      helperText={errors.confirmPassword}
                    autoComplete="new-password"
                      size="small"
                  />
                  </Grid>
                </Grid>

                {/* Password Strength */}
              {formData.password && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
                        Password strength:
                      </Typography>
                      <Typography variant="caption" color={`${passwordStrength.color}.main`} sx={{ fontWeight: "bold" }}>
                        {passwordStrength.label}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={passwordStrength.strength}
                      color={passwordStrength.color as any}
                      sx={{ height: 4, borderRadius: 2 }}
                    />
                  </Box>
                )}

                <Button
                type="submit"
                  fullWidth
                  variant="contained"
                disabled={isLoading || !formData.name || !formData.username || !formData.email || !formData.password || !formData.confirmPassword}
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
                    "Create Account"
                  )}
                </Button>
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography variant="body2" color="text.secondary">
                Already have an account?{" "}
                  <Link href="/auth/signin" style={{ textDecoration: "none" }}>
                    <Typography component="span" color="primary" sx={{ fontWeight: 600 }}>
                  Sign in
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