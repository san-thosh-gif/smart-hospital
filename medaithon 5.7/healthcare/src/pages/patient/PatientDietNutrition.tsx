import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Utensils, Apple, Coffee, Sunset, Moon } from "lucide-react";

export default function PatientDietNutrition() {
  const navigate = useNavigate();
  const uhid = localStorage.getItem("patient_uhid") || "UHID001";

  const dietPlans = {
    "Cardiac Diet": {
      description: "Low-sodium, heart-healthy diet plan",
      meals: {
        breakfast: ["Oatmeal with berries", "Green tea", "Almonds (10-12)"],
        lunch: ["Grilled chicken salad", "Brown rice", "Steamed vegetables"],
        snack: ["Fresh fruit", "Low-fat yogurt"],
        dinner: ["Baked fish", "Quinoa", "Mixed green salad"],
      },
      guidelines: [
        "Limit sodium intake to 2000mg per day",
        "Include omega-3 rich foods",
        "Avoid trans fats and saturated fats",
        "Eat plenty of fruits and vegetables",
      ],
    },
    "Diabetes Management": {
      description: "Balanced diet for blood sugar control",
      meals: {
        breakfast: ["Whole wheat toast", "Boiled eggs", "Sugar-free milk"],
        lunch: ["Dal (lentils)", "Roti", "Vegetable curry"],
        snack: ["Nuts", "Apple slices"],
        dinner: ["Grilled paneer", "Brown rice", "Salad"],
      },
      guidelines: [
        "Monitor carbohydrate intake",
        "Choose low glycemic index foods",
        "Eat small, frequent meals",
        "Stay hydrated with water",
      ],
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/patient/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Diet & Nutrition Plans</h1>
          <p className="text-white/90">UHID: {uhid}</p>
        </div>
      </div>

      <div className="container py-8">
        <div className="space-y-8">
          {Object.entries(dietPlans).map(([planName, plan]) => (
            <Card key={planName}>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Utensils className="h-6 w-6 text-primary" />
                  {planName}
                </CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Meal Plan */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Daily Meal Plan</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className="bg-muted/30">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Coffee className="h-5 w-5 text-primary" />
                          Breakfast
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {plan.meals.breakfast.map((item, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <Apple className="h-4 w-4 text-success" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="bg-muted/30">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Sunset className="h-5 w-5 text-primary" />
                          Lunch
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {plan.meals.lunch.map((item, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <Apple className="h-4 w-4 text-success" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="bg-muted/30">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Apple className="h-5 w-5 text-primary" />
                          Snack
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {plan.meals.snack.map((item, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <Apple className="h-4 w-4 text-success" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="bg-muted/30">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Moon className="h-5 w-5 text-primary" />
                          Dinner
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {plan.meals.dinner.map((item, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <Apple className="h-4 w-4 text-success" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Guidelines */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Nutritional Guidelines</h3>
                  <div className="bg-muted/30 rounded-lg p-4">
                    <ul className="space-y-2">
                      {plan.guidelines.map((guideline, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                          <span>{guideline}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
