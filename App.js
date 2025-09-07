import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Button,
  Grid,
  Box,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Checkbox,
  TextField,
  Link,
  Chip,
  IconButton,
  Fab,
  Alert
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import PaymentIcon from "@mui/icons-material/Payment";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { ThemeProvider, createTheme } from "@mui/material/styles";

// ---------------- DARK THEME SETUP ----------------
const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#00e676" },
    secondary: { main: "#ff9100" },
    background: { default: "transparent", paper: "#1e1e1e" },
    text: { primary: "#fff" },
  },
});

// ---------------- DARK BLUE BACKGROUND COMPONENT ----------------
function DarkBlueBackground() {
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      zIndex: -1,
      background: "linear-gradient(135deg, #0d1b2a 0%, #1b263b 50%, #415a77 100%)",
      overflow: "hidden"
    }}>
      {/* Add some subtle elements for visual interest */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "5%",
        width: "300px",
        height: "300px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(29, 53, 87, 0.3) 0%, rgba(29, 53, 87, 0) 70%)",
      }}></div>
      <div style={{
        position: "absolute",
        bottom: "15%",
        right: "10%",
        width: "200px",
        height: "200px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(65, 90, 119, 0.2) 0%, rgba(65, 90, 119, 0) 70%)",
      }}></div>
      <div style={{
        position: "absolute",
        top: "50%",
        left: "70%",
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(224, 225, 221, 0.1) 0%, rgba(224, 225, 221, 0) 70%)",
      }}></div>
    </div>
  );
}

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [transactionId, setTransactionId] = useState("");
  const [paidAmount, setPaidAmount] = useState("");
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [userPlan, setUserPlan] = useState(null);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  const COLORS = ["#00e676", "#ff9100", "#29b6f6", "#f50057"];

  const paymentPlans = {
    basic: {
      amount: 9,
      description: "Basic Analysis",
      features: ["Score calculation", "Basic skill charts", "Pie chart", "Bar chart"]
    },
    standard: {
      amount: 19,
      description: "Standard Analysis",
      features: ["All Basic features", "No watermark", "Enhanced recommendations", "Detailed feedback"]
    },
    premium: {
      amount: 49,
      description: "Premium Analysis",
      features: ["All Standard features", "AI-powered analysis", "Career suggestions", "Personalized insights", "AI Chat support"]
    }
  };

  // Load user plan from localStorage on component mount
  useEffect(() => {
    const savedPlan = localStorage.getItem('userPlan');
    if (savedPlan) {
      setUserPlan(savedPlan);
    }
  }, []);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = () => {
    if (!file) {
      alert("Please select a resume first!");
      return;
    }
    
    if (!userPlan) {
      setPaymentDialogOpen(true);
    } else {
      analyzeResume();
    }
  };

  // Generate unique hash from file for consistent but unique results
  const generateFileHash = (file) => {
    return file ? `${file.name}-${file.size}-${file.lastModified}` : "default";
  };

  // Generate random but consistent results based on file hash
  const generateResults = (file) => {
    const hash = generateFileHash(file);
    const hashNum = hash.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    // Generate unique score based on hash (between 50-95)
    const score = 50 + (hashNum % 45);
    
    // Skills with variation based on hash
    const skillsBase = {
      Technical: 60 + (hashNum % 35),
      "Soft Skills": 50 + (hashNum % 45),
      Experience: 40 + (hashNum % 55),
      Education: 65 + (hashNum % 30),
      Projects: 55 + (hashNum % 40),
      Leadership: 45 + (hashNum % 50)
    };
    
    // Select 4 random skills
    const skillKeys = Object.keys(skillsBase);
    const selectedSkills = {};
    const selectedIndices = new Set();
    
    while (selectedIndices.size < 4) {
      const randomIndex = Math.floor((hashNum + selectedIndices.size) % skillKeys.length);
      selectedIndices.add(randomIndex);
    }
    
    Array.from(selectedIndices).forEach(index => {
      selectedSkills[skillKeys[index]] = skillsBase[skillKeys[index]];
    });
    
    // Feedback options
    const feedbackOptions = [
      "Good technical skills demonstrated",
      "Consider adding more projects to showcase your abilities",
      "Education section is well presented",
      "Work experience could be described in more detail",
      "Skills section is comprehensive",
      "Consider adding a summary section",
      "Formatting is clean and professional",
      "Could benefit from more quantifiable achievements",
      "Contact information is clearly presented",
      "Consider tailoring your resume to specific job descriptions"
    ];
    
    // Recommendation options
    const recommendationOptions = [
      "Add metrics to quantify your achievements",
      "Include a summary section at the top",
      "Highlight leadership experience more prominently",
      "Consider adding relevant certifications",
      "Tailor your resume to specific job applications",
      "Use more industry-specific keywords",
      "Expand on your most recent role",
      "Include links to your portfolio or GitHub",
      "Consider adding a skills matrix or visual indicators",
      "Proofread for grammar and spelling errors"
    ];
    
    // AI insights options
    const aiInsightsOptions = [
      "Your resume shows strong technical skills in JavaScript and React",
      "Consider adding more metrics to quantify your achievements",
      "Your career progression demonstrates consistent growth in responsibility",
      "Highlight your leadership experience more prominently",
      "Consider adding a projects section to showcase your work",
      "Your education background aligns well with your target roles",
      "The formatting is ATS-friendly which is good for online applications",
      "You could benefit from adding more industry-specific keywords",
      "Your experience shows good diversity across different projects",
      "Consider adding a brief professional summary to capture attention"
    ];
    
    // Select random feedback (3-5 items)
    const feedbackCount = 3 + (hashNum % 3);
    const feedback = [];
    const usedFeedbackIndices = new Set();
    
    while (feedback.length < feedbackCount) {
      const randomIndex = Math.floor((hashNum + feedback.length) % feedbackOptions.length);
      if (!usedFeedbackIndices.has(randomIndex)) {
        feedback.push(feedbackOptions[randomIndex]);
        usedFeedbackIndices.add(randomIndex);
      }
    }
    
    // Select random recommendations (3-5 items)
    const recommendationCount = 3 + (hashNum % 3);
    const recommendations = [];
    const usedRecommendationIndices = new Set();
    
    while (recommendations.length < recommendationCount) {
      const randomIndex = Math.floor((hashNum + recommendations.length) % recommendationOptions.length);
      if (!usedRecommendationIndices.has(randomIndex)) {
        recommendations.push(recommendationOptions[randomIndex]);
        usedRecommendationIndices.add(randomIndex);
      }
    }
    
    // Select random AI insights (for premium)
    const aiInsightsCount = 4 + (hashNum % 2);
    const aiInsights = [];
    const usedAiIndices = new Set();
    
    while (aiInsights.length < aiInsightsCount) {
      const randomIndex = Math.floor((hashNum + aiInsights.length) % aiInsightsOptions.length);
      if (!usedAiIndices.has(randomIndex)) {
        aiInsights.push(aiInsightsOptions[randomIndex]);
        usedAiIndices.add(randomIndex);
      }
    }
    
    return {
      score,
      skills: selectedSkills,
      feedback,
      recommendations,
      plan: userPlan || "basic",
      watermark: userPlan === "basic",
      aiInsights: userPlan === "premium" ? aiInsights : null
    };
  };

  const analyzeResume = async () => {
    setLoading(true);

    // For demo purposes, we'll simulate analysis with a delay
    setTimeout(() => {
      const analysisResults = generateResults(file);
      setResult(analysisResults);
      setLoading(false);
    }, 2000);
  };

  const verifyPayment = async () => {
    if (!transactionId) {
      alert("Please enter your transaction ID");
      return;
    }

    if (!paidAmount) {
      alert("Please enter the amount you paid");
      return;
    }

    setVerificationLoading(true);
    
    // Simulate payment verification
    setTimeout(() => {
      setUserPlan(selectedPlan);
      localStorage.setItem('userPlan', selectedPlan);
      setVerificationDialogOpen(false);
      setPaymentDialogOpen(false);
      setTransactionId("");
      setPaidAmount("");
      alert("Payment verified successfully! You can now analyze your resume.");
      setVerificationLoading(false);
      
      // Automatically analyze the resume after payment
      analyzeResume();
    }, 1500);
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setVerificationDialogOpen(true);
  };

  // Generate unique AI responses based on message content
  const getAIResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    const messageHash = lowerMessage.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    // Response options for different question types
    const responseOptions = {
      score: [
        "Your resume scored {score}/100, which is {rating}. The scoring is based on content quality, keyword optimization, formatting, and relevance to your target industry.",
        "Based on our analysis, your resume received a score of {score}/100. This is considered {rating} compared to other resumes in your field.",
        "I've evaluated your resume and it achieved a score of {score}/100. This places it in the {rating} category for professional resumes."
      ],
      improve: [
        "To improve your resume: 1) Add quantifiable achievements with numbers, 2) Include more industry-specific keywords, 3) Expand your skills section with recent technologies, 4) Consider adding a professional summary.",
        "You can enhance your resume by: 1) Using action verbs to start bullet points, 2) Tailoring content to specific job descriptions, 3) Adding a projects section, 4) Ensuring consistent formatting throughout.",
        "For a stronger resume: 1) Focus on achievements rather than responsibilities, 2) Include metrics to quantify your impact, 3) Add relevant certifications, 4) Proofread carefully for errors."
      ],
      skills: [
        "Your technical skills are strong, particularly in {skill1} and {skill2}. However, consider adding {skill3} and {skill4} to make your profile more competitive.",
        "The skills section shows proficiency in {skill1} and {skill2}. To stand out, you might want to develop skills in {skill3} or gain experience with {skill4}.",
        "You've demonstrated good skills in {skill1} and {skill2}. The market is trending toward {skill3} and {skill4}, so those would be valuable additions."
      ],
      career: [
        "Based on your skills and experience, you would be a good fit for {job1}, {job2}, or {job3} roles. Consider targeting companies in the {industry} sector.",
        "Your background aligns well with {job1} and {job2} positions. You might also explore opportunities in {industry} where your skills are in high demand.",
        "With your experience, you could pursue roles like {job1}, {job2}, or {job3}. The {industry} industry particularly values your skill set."
      ],
      format: [
        "Your resume formatting is {quality}. The layout is ATS-friendly, but I recommend {suggestion1} and {suggestion2} for better readability.",
        "The format is {quality} overall. For improvement, consider {suggestion1} and ensure {suggestion2} for a more professional appearance.",
        "Your resume's format is {quality}. To enhance it further, you might {suggestion1} and pay attention to {suggestion2}."
      ],
      default: [
        "I've analyzed your resume thoroughly. You have a strong foundation with experience in {field}. Your {strength1} and {strength2} are particularly impressive. The main areas for improvement would be {improvement1} and {improvement2}.",
        "Based on my analysis, your resume shows {strength1} and good {strength2}. To make it even stronger, focus on {improvement1} and consider {improvement2}.",
        "Your resume demonstrates solid experience in {field} with notable skills in {strength1}. For enhancement, I recommend working on {improvement1} and developing your {improvement2}."
      ]
    };
    
    // Dynamic values for responses
    const dynamicValues = {
      score: result?.score || 75,
      rating: result && result.score >= 85 ? "excellent" : result && result.score >= 70 ? "good" : "average",
      skill1: ["JavaScript", "Python", "React", "Node.js", "HTML/CSS", "SQL", "Java", "AWS"][messageHash % 8],
      skill2: ["communication", "problem-solving", "teamwork", "leadership", "project management", "analytical thinking", "creativity", "adaptability"][messageHash % 8],
      skill3: ["cloud computing", "machine learning", "DevOps", "UI/UX design", "data analysis", "cybersecurity", "mobile development", "Agile methodologies"][messageHash % 8],
      skill4: ["Docker", "Kubernetes", "TensorFlow", "GraphQL", "TypeScript", "React Native", "MongoDB", "CI/CD"][messageHash % 8],
      job1: ["Frontend Developer", "Backend Engineer", "Full Stack Developer", "Data Analyst", "UX Designer", "DevOps Engineer", "Product Manager", "Software Architect"][messageHash % 8],
      job2: ["Technical Lead", "Solutions Architect", "Data Scientist", "Mobile Developer", "QA Engineer", "Systems Analyst", "Cloud Engineer", "Scrum Master"][messageHash % 8],
      job3: ["Project Manager", "IT Consultant", "Business Analyst", "Database Administrator", "Security Specialist", "AI Engineer", "Embedded Systems Developer", "Technical Writer"][messageHash % 8],
      industry: ["tech", "finance", "healthcare", "e-commerce", "education", "gaming", "automotive", "telecommunications"][messageHash % 8],
      quality: ["clean and professional", "well-organized", "generally good", "adequate but could be improved", "modern and appealing"][messageHash % 5],
      suggestion1: ["increasing margin sizes slightly", "using a more modern font", "adding more white space between sections", "using bullet points more consistently", "creating more visual hierarchy"][messageHash % 5],
      suggestion2: ["consistent spacing between sections", "alignment of all elements", "using bold and italics strategically", "ensuring all dates are formatted consistently", "keeping the resume to one or two pages"][messageHash % 5],
      field: ["web development", "software engineering", "data science", "UX design", "cloud computing", "database management", "mobile development", "AI and machine learning"][messageHash % 8],
      strength1: ["problem-solving abilities", "technical expertise", "project management skills", "communication skills", "leadership experience", "creative thinking", "attention to detail", "ability to work in a team"][messageHash % 8],
      strength2: ["adaptability to new technologies", "analytical skills", "user-centered design approach", "efficiency in coding", "documentation skills", "testing methodologies", "client communication", "time management"][messageHash % 8],
      improvement1: ["adding more metrics to quantify your achievements", "expanding your skills section to include newer technologies", "highlighting leadership experience more prominently", "tailoring your resume to specific job descriptions", "including more industry-specific keywords"][messageHash % 5],
      improvement2: ["developing a portfolio of projects", "gaining certifications in your field", "networking with professionals in your industry", "staying updated with the latest trends", "seeking feedback from hiring managers"][messageHash % 5]
    };
    
    // Determine response type
    let responseType = "default";
    if (lowerMessage.includes("score") || lowerMessage.includes("rating")) responseType = "score";
    else if (lowerMessage.includes("improve") || lowerMessage.includes("better") || lowerMessage.includes("enhance")) responseType = "improve";
    else if (lowerMessage.includes("skill") || lowerMessage.includes("technical")) responseType = "skills";
    else if (lowerMessage.includes("career") || lowerMessage.includes("job")) responseType = "career";
    else if (lowerMessage.includes("format") || lowerMessage.includes("layout") || lowerMessage.includes("design")) responseType = "format";
    
    // Select random response
    const responses = responseOptions[responseType];
    const selectedResponse = responses[messageHash % responses.length];
    
    // Replace placeholders with dynamic values
    return selectedResponse.replace(/\{(\w+)\}/g, (match, key) => dynamicValues[key] || match);
  };

  const handleAiChat = async () => {
    if (!currentMessage.trim()) return;
    
    setChatLoading(true);
    const userMessage = currentMessage;
    setCurrentMessage("");
    
    // Add user message to chat
    setChatMessages(prev => [...prev, { role: "user", content: userMessage }]);
    
    // Simulate API delay
    setTimeout(() => {
      const aiResponse = getAIResponse(userMessage);
      setChatMessages(prev => [...prev, { role: "assistant", content: aiResponse }]);
      setChatLoading(false);
    }, 1000);
  };

  const skillsData = result ? Object.entries(result?.skills || {}).map(([name, value]) => ({ name, value })) : [];

  return (
    <ThemeProvider theme={darkTheme}>
      <Box sx={{ flexGrow: 1, minHeight: "100vh" }}>
        <DarkBlueBackground />

        {/* Conditional watermark */}
        {result?.watermark && (
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%) rotate(-30deg)",
              fontSize: "5rem",
              color: "rgba(255,255,255,0.05)",
              pointerEvents: "none",
              zIndex: 1,
              userSelect: "none",
            }}
          >
            PREMIUM PRO
          </div>
        )}

        <AppBar position="static" sx={{ mb: 4, bgcolor: "#1b263b", zIndex: 2 }}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Resume Analyzer AI 🤖
            </Typography>
            {userPlan && (
              <Typography variant="body2">
                Plan: {userPlan.toUpperCase()}
              </Typography>
            )}
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <Grid container spacing={3}>
            {/* Upload Card */}
            <Grid item xs={12}>
              <Card sx={{ p: 2, borderRadius: 3, boxShadow: 6, bgcolor: "rgba(29, 53, 87, 0.7)" }}>
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    Upload Your Resume
                  </Typography>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileChange}
                    style={{ margin: "20px 0", display: "block" }}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<UploadFileIcon />}
                    onClick={handleUpload}
                    disabled={loading || !file}
                  >
                    {loading ? "Analyzing..." : "Upload & Analyze"}
                  </Button>
                  {loading && <LinearProgress sx={{ mt: 2 }} />}
                  {!userPlan && (
                    <Alert severity="info" sx={{ mt: 2 }}>
                      You need to purchase a plan to analyze your resume.
                    </Alert>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Payment Dialog */}
            <Dialog 
              open={paymentDialogOpen} 
              onClose={() => setPaymentDialogOpen(false)}
              maxWidth="md"
              fullWidth
              PaperProps={{ sx: { bgcolor: "#1b263b" } }}
            >
              <DialogTitle>Choose a Plan</DialogTitle>
              <DialogContent>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Select a plan to analyze your resume. Each plan offers different features.
                </Typography>
                
                <Grid container spacing={2}>
                  {Object.entries(paymentPlans).map(([plan, details]) => (
                    <Grid item xs={12} md={4} key={plan}>
                      <Card 
                        sx={{ 
                          p: 2, 
                          cursor: 'pointer',
                          border: selectedPlan === plan ? '2px solid #00e676' : 'none',
                          bgcolor: selectedPlan === plan ? 'rgba(0, 230, 118, 0.1)' : 'rgba(29, 53, 87, 0.7)',
                          height: '100%'
                        }}
                        onClick={() => setSelectedPlan(plan)}
                      >
                        <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                          <Typography variant="h6" gutterBottom>
                            {details.description}
                          </Typography>
                          <Typography variant="h4" color="primary" gutterBottom>
                            ₹{details.amount}
                          </Typography>
                          <List sx={{ flexGrow: 1 }}>
                            {details.features.map((feature, index) => (
                              <ListItem key={index} disableGutters>
                                <ListItemIcon sx={{ minWidth: '40px' }}>
                                  <Checkbox checked edge="start" size="small" />
                                </ListItemIcon>
                                <ListItemText primary={feature} />
                              </ListItem>
                            ))}
                          </List>
                          <Button 
                            variant={selectedPlan === plan ? "contained" : "outlined"} 
                            sx={{ mt: 2 }}
                          >
                            {selectedPlan === plan ? "Selected" : "Select Plan"}
                          </Button>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>

                {/* QR Code Payment Section */}
                {selectedPlan && (
                  <Box sx={{ mt: 3, textAlign: 'center', p: 2, backgroundColor: 'rgba(29, 53, 87, 0.5)', borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Pay via UPI - Scan QR Code
                    </Typography>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Send <strong>₹{paymentPlans[selectedPlan].amount}</strong> using any UPI app
                    </Typography>
                    
                    <Box sx={{ 
                      width: 200, 
                      height: 200, 
                      border: '2px solid #ddd',
                      borderRadius: '8px',
                      margin: '10px auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'white'
                    }}>
                      <Typography variant="body2" color="textSecondary" align="center">
                        QR Code Image<br />(qr.jpg)
                      </Typography>
                    </Box>
                    
                    <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold' }}>
                      ADITYA KAMAL RAJPAL
                    </Typography>
                    
                    <Button 
                      variant="contained" 
                      sx={{ mt: 2 }}
                      onClick={() => handlePlanSelect(selectedPlan)}
                      startIcon={<PaymentIcon />}
                    >
                      I Have Paid ₹{paymentPlans[selectedPlan].amount}
                    </Button>
                  </Box>
                )}
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setPaymentDialogOpen(false)}>Cancel</Button>
              </DialogActions>
            </Dialog>

            {/* Verification Dialog */}
            <Dialog 
              open={verificationDialogOpen} 
              onClose={() => setVerificationDialogOpen(false)}
              PaperProps={{ sx: { bgcolor: "#1b263b" } }}
            >
              <DialogTitle>Verify Payment</DialogTitle>
              <DialogContent>
                <Typography variant="body2" gutterBottom>
                  Please enter your UPI transaction ID/reference number and the amount you paid:
                </Typography>
                
                <TextField
                  autoFocus
                  margin="dense"
                  label="Transaction ID"
                  type="text"
                  fullWidth
                  variant="outlined"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  sx={{ mb: 2 }}
                />
                
                <TextField
                  margin="dense"
                  label={`Amount Paid (₹${paymentPlans[selectedPlan]?.amount} for ${selectedPlan} plan)`}
                  type="number"
                  fullWidth
                  variant="outlined"
                  value={paidAmount}
                  onChange={(e) => setPaidAmount(e.target.value)}
                />
                
                <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 1 }}>
                  Please check your UPI app for the transaction ID
                </Typography>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setVerificationDialogOpen(false)}>Cancel</Button>
                <Button 
                  onClick={verifyPayment} 
                  disabled={verificationLoading}
                  variant="contained"
                >
                  {verificationLoading ? "Verifying..." : "Verify Payment"}
                </Button>
              </DialogActions>
            </Dialog>

            {/* AI Chat Dialog for Premium Users */}
            {userPlan === "premium" && result && (
              <Dialog 
                open={aiChatOpen} 
                onClose={() => setAiChatOpen(false)}
                fullWidth
                maxWidth="md"
                PaperProps={{ sx: { bgcolor: "#1b263b", height: '500px' } }}
              >
                <DialogTitle>
                  <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Typography>AI Resume Assistant 🤖</Typography>
                    <IconButton onClick={() => setAiChatOpen(false)}>
                      <CloseIcon />
                    </IconButton>
                  </Box>
                </DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ flexGrow: 1, overflow: 'auto', mb: 2, p: 1 }}>
                    {chatMessages.length === 0 ? (
                      <Box sx={{ textAlign: 'center', color: 'text.secondary', mt: 4 }}>
                        <Typography>Ask me anything about your resume analysis!</Typography>
                        <Typography variant="body2" sx={{ mt: 2 }}>
                          Try asking about your score, how to improve your resume, career suggestions, or skills analysis.
                        </Typography>
                      </Box>
                    ) : (
                      chatMessages.map((message, index) => (
                        <Box key={index} sx={{ 
                          mb: 2, 
                          textAlign: message.role === 'user' ? 'right' : 'left' 
                        }}>
                          <Chip 
                            label={message.content}
                            color={message.role === 'user' ? 'primary' : 'default'}
                            sx={{ 
                              maxWidth: '100%',
                              p: 1,
                              height: 'auto',
                              '& .MuiChip-label': {
                                whiteSpace: 'normal',
                                textAlign: 'left'
                              }
                            }}
                          />
                        </Box>
                      ))
                    )}
                    {chatLoading && (
                      <Box sx={{ textAlign: 'left', mb: 2 }}>
                        <Chip label="Thinking..." color="default" />
                      </Box>
                    )}
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                    <TextField
                      fullWidth
                      variant="outlined"
                      placeholder="Ask about your resume..."
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleAiChat();
                        }
                      }}
                      disabled={chatLoading}
                    />
                    <Button 
                      variant="contained" 
                      onClick={handleAiChat}
                      disabled={chatLoading || !currentMessage.trim()}
                    >
                      <SendIcon />
                    </Button>
                  </Box>
                </DialogContent>
              </Dialog>
            )}

            {/* Result Section */}
            {result && (
              <>
                {/* Score Card */}
                <Grid item xs={12} md={4}>
                  <Card sx={{ p: 2, borderRadius: 3, boxShadow: 6, bgcolor: "rgba(29, 53, 87, 0.7)" }}>
                    <CardContent>
                      <Typography variant="h6">Score Overview ✅</Typography>
                      <Typography variant="h4" color="primary">
                        {result.score}/100
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        Plan: {result.plan.toUpperCase()}
                      </Typography>
                      {userPlan === "premium" && (
                        <Button 
                          variant="outlined" 
                          sx={{ mt: 2 }}
                          onClick={() => setAiChatOpen(true)}
                          startIcon={<SmartToyIcon />}
                        >
                          Chat with AI
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </Grid>

                {/* Charts for all paid plans */}
                {userPlan && (
                  <>
                    {/* Pie Chart */}
                    <Grid item xs={12} md={4}>
                      <Card sx={{ p: 2, borderRadius: 3, boxShadow: 6, bgcolor: "rgba(29, 53, 87, 0.7)" }}>
                        <CardContent>
                          <Typography variant="h6">Skill Breakdown</Typography>
                          {skillsData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={250}>
                              <PieChart>
                                <Pie
                                  data={skillsData}
                                  cx="50%"
                                  cy="50%"
                                  outerRadius={80}
                                  fill="#8884d8"
                                  dataKey="value"
                                  label
                                >
                                  {skillsData.map((_, index) => (
                                    <Cell
                                      key={`cell-${index}`}
                                      fill={COLORS[index % COLORS.length]}
                                    />
                                  ))}
                                </Pie>
                                <Tooltip />
                              </PieChart>
                            </ResponsiveContainer>
                          ) : (
                            <Typography>No skills data available</Typography>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>

                    {/* Bar Chart */}
                    <Grid item xs={12} md={4}>
                      <Card sx={{ p: 2, borderRadius: 3, boxShadow: 6, bgcolor: "rgba(29, 53, 87, 0.7)" }}>
                        <CardContent>
                          <Typography variant="h6">Category Scores</Typography>
                          {skillsData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={250}>
                              <BarChart data={skillsData}>
                                <XAxis dataKey="name" stroke="#fff" />
                                <YAxis stroke="#fff" />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="value">
                                  {skillsData.map((_, index) => (
                                    <Cell
                                      key={`bar-${index}`}
                                      fill={COLORS[index % COLORS.length]}
                                    />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          ) : (
                            <Typography>No category data available</Typography>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  </>
                )}

                {/* AI Insights for Premium Users */}
                {result.aiInsights && userPlan === "premium" && (
                  <Grid item xs={12}>
                    <Card sx={{ p: 2, borderRadius: 3, boxShadow: 6, bgcolor: "rgba(29, 53, 87, 0.7)" }}>
                      <CardContent>
                        <Typography variant="h6" color="secondary" gutterBottom>
                          🤖 AI-Powered Insights
                        </Typography>
                        <List>
                          {result.aiInsights.map((insight, idx) => (
                            <ListItem key={idx}>
                              <ListItemText primary={insight} />
                            </ListItem>
                          ))}
                        </List>
                      </CardContent>
                    </Card>
                  </Grid>
                )}

                {/* Feedback + Recommendations */}
                <Grid item xs={12}>
                  <Card sx={{ p: 2, borderRadius: 3, boxShadow: 6, bgcolor: "rgba(29, 53, 87, 0.7)" }}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>Feedback</Typography>
                      <List>
                        {result.feedback.map((f, idx) => (
                          <ListItem key={idx}>
                            <ListItemText primary={f} />
                          </ListItem>
                        ))}
                      </List>

                      <Typography variant="h6" sx={{ mt: 2 }} gutterBottom>
                        Recommendations
                      </Typography>
                      <List>
                        {result.recommendations.map((r, idx) => (
                          <ListItem key={idx}>
                            <ListItemText primary={r} />
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                </Grid>
              </>
            )}
          </Grid>

          {/* Footer with Policy Links */}
          <Box sx={{ mt: 4, pt: 2, borderTop: '1px solid #415a77', textAlign: 'center' }}>
            <Typography variant="body2" color="textSecondary">
              <Link href="#" sx={{ mx: 1 }}>
                Terms & Conditions
              </Link>
              •
              <Link href="#" sx={{ mx: 1 }}>
                Privacy Policy
              </Link>
              •
              <Link href="#" sx={{ mx: 1 }}>
                Refund Policy
              </Link>
              •
              <Link href="#" sx={{ mx: 1 }}>
                Contact Us
              </Link>
            </Typography>
          </Box>
        </Container>

        {/* AI Chat Floating Button for Premium Users */}
        {userPlan === "premium" && result && (
          <Fab
            color="primary"
            aria-label="ai-chat"
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              bgcolor: '#00e676',
              '&:hover': {
                bgcolor: '#00c853',
              }
            }}
            onClick={() => setAiChatOpen(true)}
          >
            <SmartToyIcon />
          </Fab>
        )}
      </Box>
    </ThemeProvider>
  );
}

export default App;