
import { useMemo } from "react";

interface TaglineDisplayProps {
  eventLocation?: string;
}

const TaglineDisplay = ({ eventLocation }: TaglineDisplayProps) => {
  const taglinePools = {
    usa: [
      "Investigate America's darkest secrets, from haunted ships to ghost towns lost in time.",
      "Where the dead still whisper, sleep inside America's most haunted hotels.",
      "From desert cemeteries to abandoned opera houses, fear has many rooms.",
      "Experience the paranormal firsthand, if you dare to stay the night."
    ],
    tasmania: [
      "Australia's most haunted state, where echoes of the past never sleep.",
      "History clings to every stone, Tasmania hides what others fear.",
      "Haunted by stories long buried, uncover Tasmania's darker truth.",
      "Ghosts of convicts past still linger in the Tasmanian mist."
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
