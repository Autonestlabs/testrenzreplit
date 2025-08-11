import { ExternalLink, Users, Calendar, MessageSquare, Share2, Linkedin, Twitter, Globe, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";

export default function SocialIntegration() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const socialPlatforms = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      handle: "@renzodelzo",
      followers: "2.5K+",
      description: "Strategic insights and industry thought leadership",
      color: "bg-blue-600 hover:bg-blue-700",
      url: "https://linkedin.com/in/renzodelzo",
      metrics: {
        posts: 42,
        engagement: "15%",
        connections: "2,500+"
      }
    },
    {
      name: "Twitter",
      icon: Twitter,
      handle: "@renzodelzo",
      followers: "1.8K+",
      description: "Innovation, strategy, and business transformation insights",
      color: "bg-sky-500 hover:bg-sky-600",
      url: "https://twitter.com/renzodelzo",
      metrics: {
        posts: 156,
        engagement: "8.2%",
        followers: "1,800+"
      }
    },
    {
      name: "GitHub",
      icon: Github,
      handle: "@renzodelzo",
      followers: "420+",
      description: "Open source contributions and technical projects",
      color: "bg-gray-800 hover:bg-gray-900",
      url: "https://github.com/renzodelzo",
      metrics: {
        repositories: 24,
        contributions: "500+",
        stars: "180+"
      }
    },
    {
      name: "Portfolio Blog",
      icon: Globe,
      handle: "renzodelzo.com/blog",
      followers: "850+ readers",
      description: "Strategic insights and case studies",
      color: "bg-electric-blue hover:bg-blue-700",
      url: "/blog",
      metrics: {
        articles: 18,
        views: "12K+",
        subscribers: "850+"
      }
    }
  ];

  const recentActivity = [
    {
      platform: "LinkedIn",
      type: "article",
      title: "The Future of Strategic Consulting in the AI Era",
      engagement: "127 reactions, 23 comments",
      time: "2 days ago",
      icon: Linkedin
    },
    {
      platform: "Twitter",
      type: "thread",
      title: "5 key principles for successful digital transformation...",
      engagement: "89 retweets, 156 likes",
      time: "4 days ago",
      icon: Twitter
    },
    {
      platform: "GitHub",
      type: "repository",
      title: "Released strategy-framework v2.1 with new analytics features",
      engagement: "12 stars, 5 forks",
      time: "1 week ago",
      icon: Github
    },
    {
      platform: "Blog",
      type: "post",
      title: "Building High-Performance Teams in Remote Environments",
      engagement: "245 views, 18 shares",
      time: "1 week ago",
      icon: Globe
    }
  ];

  const upcomingEvents = [
    {
      title: "Strategic Innovation Summit 2025",
      type: "Speaking Engagement",
      date: "March 15, 2025",
      platform: "LinkedIn Live",
      topic: "AI-Driven Business Transformation"
    },
    {
      title: "Tech Leadership Roundtable",
      type: "Panel Discussion",
      date: "March 22, 2025",
      platform: "Twitter Spaces",
      topic: "Future of Work and Leadership"
    }
  ];

  return (
    <section className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-blue font-semibold text-sm uppercase tracking-wider">Professional Network</span>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 mb-6">
            Connect & Collaborate
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Join me across professional platforms for insights, discussions, and collaborative opportunities in strategy, innovation, and business transformation.
          </p>
        </div>

        {/* Social Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {socialPlatforms.map((platform, index) => {
            const IconComponent = platform.icon;
            return (
              <div
                key={platform.name}
                className={`transform transition-all duration-500 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white border-gray-100">
                  <CardHeader className="text-center pb-4">
                    <div className={`inline-flex p-4 rounded-full text-white mb-4 ${platform.color} transition-all duration-300 group-hover:scale-110`}>
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-xl font-bold text-charcoal">{platform.name}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {platform.handle}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="mb-4">
                      <div className="text-2xl font-bold text-electric-blue mb-1">{platform.followers}</div>
                      <div className="text-sm text-gray-500">Followers/Connections</div>
                    </div>
                    <p className="text-sm text-gray-700 mb-6 leading-relaxed">{platform.description}</p>
                    
                    {/* Platform Metrics */}
                    <div className="grid grid-cols-3 gap-2 mb-6 text-xs">
                      {Object.entries(platform.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="font-semibold text-charcoal">{value}</div>
                          <div className="text-gray-500 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    <Button 
                      className={`w-full ${platform.color} text-white transition-all duration-300`}
                      onClick={() => window.open(platform.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Connect
                    </Button>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center text-charcoal">
                <MessageSquare className="w-5 h-5 mr-2 text-electric-blue" />
                Recent Activity
              </CardTitle>
              <CardDescription>Latest posts and contributions across platforms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, index) => {
                const IconComponent = activity.icon;
                return (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-light-grey rounded-lg hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex-shrink-0">
                      <div className="p-2 bg-white rounded-full shadow-sm">
                        <IconComponent className="w-4 h-4 text-electric-blue" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge variant="outline" className="text-xs">{activity.platform}</Badge>
                        <Badge variant="secondary" className="text-xs">{activity.type}</Badge>
                      </div>
                      <h4 className="font-medium text-charcoal text-sm mb-1 leading-tight">{activity.title}</h4>
                      <p className="text-xs text-gray-600 mb-1">{activity.engagement}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-electric-blue hover:text-blue-700">
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center text-charcoal">
                <Calendar className="w-5 h-5 mr-2 text-electric-blue" />
                Upcoming Events
              </CardTitle>
              <CardDescription>Speaking engagements and collaborative sessions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="p-4 bg-light-grey rounded-lg hover:bg-gray-100 transition-colors duration-200">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-charcoal">{event.title}</h4>
                    <Badge variant="outline" className="text-xs">{event.type}</Badge>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{event.topic}</p>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {event.date}
                    </span>
                    <span className="flex items-center">
                      <Globe className="w-3 h-3 mr-1" />
                      {event.platform}
                    </span>
                  </div>
                </div>
              ))}
              
              {/* Add Event CTA */}
              <div className="text-center pt-4">
                <Button variant="outline" className="border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white">
                  <Users className="w-4 h-4 mr-2" />
                  View All Events
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Social Share CTA */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-br from-electric-blue to-blue-700 text-white max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Let's Build Something Together</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Connect with me on your preferred platform to discuss opportunities, share insights, or collaborate on innovative projects that drive meaningful business transformation.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="secondary" className="bg-white text-electric-blue hover:bg-gray-100">
                  <Mail className="w-4 h-4 mr-2" />
                  Get in Touch
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-electric-blue">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}