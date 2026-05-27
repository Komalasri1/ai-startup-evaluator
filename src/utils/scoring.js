export function calculateScore(data) {

  let score = 50;

  let strengths = [];git add .
  let risks = [];
  let recommendations = [];

  // Industry Analysis
  if (
    data.industry.toLowerCase().includes("ai")
  ) {
    score += 15;
    strengths.push("High-growth AI industry");
  } else {
    risks.push("Industry growth may be slower");
  }

  // Revenue Model
  if (
    data.revenueModel.toLowerCase().includes("subscription")
  ) {
    score += 10;
    strengths.push("Recurring revenue model");
  } else {
    recommendations.push(
      "Consider subscription-based monetization"
    );
  }

  // Competitor Analysis
  if (data.competitors > 5) {
    score -= 10;
    risks.push("Highly competitive market");
  } else {
    strengths.push("Lower competition");
  }

  // Budget Analysis
  if (data.budget > 50000) {
    score += 10;
    strengths.push("Good initial budget");
  } else {
    risks.push("Limited budget");
  }

  // Description Analysis
  if (data.description.length > 100) {
    score += 5;
    strengths.push("Detailed business idea");
  } else {
    recommendations.push(
      "Provide more detailed business planning"
    );
  }

  // Limit score
  if (score > 100) {
    score = 100;
  }

  if (score < 0) {
    score = 0;
  }

  let category = "";

  if (score >= 80) {
    category = "Excellent";
  } else if (score >= 60) {
    category = "Promising";
  } else if (score >= 40) {
    category = "Moderate";
  } else {
    category = "Risky";
  }

  return {
    score,
    category,
    strengths,
    risks,
    recommendations,
  };
}