"use client";

import { useState } from "react";
import { X, Check, Star, Zap, Crown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    id: "normal",
    title: "Normal Version",
    description: "Perfect for getting started",
    price: "Free",
    period: "forever",
    icon: Star,
    color: "bg-gray-50 border-gray-200",
    iconColor: "text-gray-600",
    features: [
      "Basic contact management",
      "Email campaigns (up to 100/month)",
      "Basic analytics",
      "Standard support"
    ],
    buttonText: "Get Started Free",
    buttonVariant: "outline"
  },
  {
    id: "paid",
    title: "Paid Version",
    description: "Advanced features for power users",
    price: "$29",
    period: "per month",
    icon: Crown,
    color: "bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200",
    iconColor: "text-purple-600",
    features: [
      "Unlimited contacts",
      "Unlimited email campaigns",
      "Advanced analytics & reporting",
      "Priority support",
      "Custom integrations",
      "Team collaboration tools"
    ],
    buttonText: "Coming Soon",
    buttonVariant: "default",
    disabled: true
  }
];

export default function SubscriptionPopup({ isOpen, onClose, onPlanSelect }) {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handlePlanSelect = (plan) => {
    if (plan.disabled) return;
    
    setSelectedPlan(plan);
    onPlanSelect(plan);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Choose Your Plan</h2>
            <p className="text-gray-600 mt-1">Select the plan that works best for you</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Plans */}
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {plans.map((plan) => {
              const IconComponent = plan.icon;
              const isSelected = selectedPlan?.id === plan.id;
              const isDisabled = plan.disabled;
              
              return (
                <Card 
                  key={plan.id}
                  className={`cursor-pointer transition-all duration-200 ${plan.color} ${
                    isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
                  } ${isDisabled ? 'opacity-60 cursor-not-allowed' : ''}`}
                  onClick={() => handlePlanSelect(plan)}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-4 p-3 rounded-full bg-white shadow-sm">
                      <IconComponent className={`w-8 h-8 ${plan.iconColor}`} />
                    </div>
                    <CardTitle className="text-xl font-semibold">{plan.title}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {plan.description}
                    </CardDescription>
                    <div className="mt-4">
                      <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-600 ml-1">/{plan.period}</span>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-700">
                          <Check className="w-4 h-4 text-green-500 mr-3 shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      variant={plan.buttonVariant}
                      className={`w-full ${isDisabled ? 'cursor-not-allowed' : ''}`}
                      disabled={isDisabled}
                    >
                      {isDisabled ? (
                        <>
                          <Zap className="w-4 h-4 mr-2" />
                          {plan.buttonText}
                        </>
                      ) : (
                        <>
                          {plan.buttonText}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 rounded-b-2xl">
          <p className="text-center text-sm text-gray-600">
            You can upgrade or downgrade your plan at any time. No hidden fees.
          </p>
        </div>
      </div>
    </div>
  );
}
