
import { useMemo } from "react";

interface TaglineDisplayProps {
  eventLocation?: string;
}

const TaglineDisplay = ({ eventLocation }: TaglineDisplayProps) => {
  const taglinePools = {
    usa: [
      "From Alcatraz to the Clown Motel, uncover secrets buried in America's haunted heartland.",
      "Walk through Goldfield Hotel, sleep aboard the USS Hornet, stand where legends refuse to die.",
      "Follow shadows through cemeteries, ghost towns, and abandoned theatres across California and Nevada.",
      "From the Amargosa Opera House to Virginia City's Old Washoe Club, the dead are waiting."
    ],
    tasmania: [
      "Australia's most haunted state, where echoes of the past never sleep.",
      "History clings to every stone, Tasmania hides what others fear.",
      "Haunted by stories long buried, uncover Tasmania's darker truth.",
      "Convict footsteps still echo through Hobart and Port Arthur, where history never rests."
    ],
    default: [
      "Join the discussion with other paranormal enthusiasts!",
      "Share your supernatural experiences with fellow investigators.",
      "Connect with others who explore the unknown.",
      "Discuss the mysteries that await in the darkness."
    ]
  };

  const randomTagline = useMemo(() => {
    let pool = taglinePools.default;
    
    if (eventLocation?.toLowerCase().includes('usa') || 
        eventLocation?.toLowerCase().includes('america') || 
        eventLocation?.toLowerCase().includes('california') || 
        eventLocation?.toLowerCase().includes('nevada')) {
      pool = taglinePools.usa;
    } else if (eventLocation?.toLowerCase().includes('tasmania') || 
               eventLocation?.toLowerCase().includes('hobart') || 
               eventLocation?.toLowerCase().includes('port arthur')) {
      pool = taglinePools.tasmania;
    }
    
    return pool[Math.floor(Math.random() * pool.length)];
  }, [eventLocation]);

  return (
    <div className="text-sm text-muted-foreground">
      {randomTagline}
    </div>
  );
};

export default TaglineDisplay;
