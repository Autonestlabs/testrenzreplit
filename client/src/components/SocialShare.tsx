import { Share2, Linkedin, Twitter, Facebook, Link, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface SocialShareProps {
  title: string;
  description?: string;
  url?: string;
  showTitle?: boolean;
}

export default function SocialShare({ title, description, url, showTitle = false }: SocialShareProps) {
  const [copied, setCopied] = useState(false);
  
  const currentUrl = url || window.location.href;
  const shareText = description || title;
  
  const shareLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "hover:bg-blue-600",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(shareText)}`
    },
    {
      name: "Twitter",
      icon: Twitter,
      color: "hover:bg-sky-500",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title + ' ' + currentUrl)}`
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "hover:bg-blue-700",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}&quote=${encodeURIComponent(shareText)}`
    }
  ];

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleShare = (shareUrl: string) => {
    window.open(shareUrl, '_blank', 'width=600,height=400,resizable=yes,scrollbars=yes');
  };

  return (
    <div className="flex flex-col space-y-4">
      {showTitle && (
        <div className="flex items-center space-x-2">
          <Share2 className="w-5 h-5 text-electric-blue" />
          <h3 className="text-lg font-semibold text-charcoal">Share</h3>
        </div>
      )}
      
      <div className="flex items-center space-x-2">
        {shareLinks.map((platform) => {
          const IconComponent = platform.icon;
          return (
            <Button
              key={platform.name}
              variant="outline"
              size="sm"
              onClick={() => handleShare(platform.url)}
              className={`flex items-center space-x-2 text-gray-600 hover:text-white transition-all duration-200 ${platform.color}`}
            >
              <IconComponent className="w-4 h-4" />
              <span className="hidden sm:inline">{platform.name}</span>
            </Button>
          );
        })}
        
        <Button
          variant="outline"
          size="sm"
          onClick={copyToClipboard}
          className="flex items-center space-x-2 text-gray-600 hover:text-white hover:bg-gray-700 transition-all duration-200"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Link'}</span>
        </Button>
      </div>
    </div>
  );
}

export function FloatingSocialShare({ title, description, url }: SocialShareProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50">
      <div className={`bg-white rounded-full shadow-lg border transition-all duration-300 ${isExpanded ? 'p-4' : 'p-2'}`}>
        {!isExpanded ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(true)}
            className="p-2 h-10 w-10 rounded-full text-electric-blue hover:bg-electric-blue hover:text-white"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        ) : (
          <div className="space-y-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-charcoal">Share</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(false)}
                className="p-1 h-6 w-6 text-gray-400 hover:text-gray-600"
              >
                ×
              </Button>
            </div>
            <SocialShare title={title} description={description} url={url} />
          </div>
        )}
      </div>
    </div>
  );
}