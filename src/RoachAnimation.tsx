import React, { useRef } from 'react';
import styled, { keyframes } from 'styled-components';

// Define the keyframes for the animation
const barkbarkAnimation = keyframes`
  0% {
    left: 55%;
    bottom: 73vw;
    transform: scaleX(-1);
    background-image: url('assets/images/roach_walk.gif');
  }
  15% {
    left: 83%;
    bottom: 73vw;
    background-image: url('assets/images/roach_walk.gif');
  }
  15.1% {
    left: 83%;
    bottom: 73vw;
    background-image: url('assets/images/roach_still.gif');
  }
  19.25% {
    left: 83%;
    bottom: 73vw;
    animation-timing-function: linear;
  }
  19.7% {
    left: 86%;
    bottom: 75vw;
    animation-timing-function: ease-in;
  }
  20% {
    left: 88%;
    bottom: 73vw;
  }
  46% {
    left:88%;
    bottom: 0.9vw;
  }
  48.1% {
    background-image: url('assets/images/roach_still.gif');
    animation-timing-function: ease-in;
  }
  48.2% {
    background-image: url('assets/images/roach_walk.gif');
    animation-timing-function: linear;
  }
  52.8% { transform: scaleX(-1); }
  52.9% { transform: scaleX(1); }
  63% {
    left:88%;
    bottom: 0.9vw;
  }
  64% {
    left:83%;
    bottom: clamp(1px, 2vw, 20px);
  }
  65% {
    left:79.5%;
    bottom: clamp(1px, 2vw, 20px);
  }
  66% {
    left:76.5%;
    bottom: 0vw;
  }
  67% {
    left:74%;
    bottom: clamp(-40px, -4vw, -1px);
  }
  68% {
    left: 72%;
    bottom: clamp(-84px, -9.5vw, -1px);
  }
  76% {
    left: 72%;
    bottom: clamp(-84px, -9.5vw, -1px);
  }
  77% {
    left:69%;
    bottom: clamp(-90px, -9vw, -1px);
  }
  78% {
    left:67%;
    bottom: clamp(-95px, -9.5vw, -1px);
  }
  79% {
    left:65.5%;
    bottom: clamp(-110px, -11vw, -1px);
  }
  80% {
    left:64%;
    bottom: clamp(-150px, -15vw, -1px);
  }
  88% {
    left:64%;
    bottom: clamp(-150px, -15vw, -1px);
  }
  89% {
    left:61%;
    bottom: clamp(-150px, -15vw, -1px);
  }
  90% {
    left:58%;
    bottom: clamp(-160px, -16vw, -1px);
  }
  91% {
    left:55.5%;
    bottom: clamp(-200px, -20vw, -1px);
  }
  92% {
    left:54%;
    bottom: clamp(-220px, -24vw, -1px);
  }
  99.9% {
    left:40%;
    bottom: clamp(-270px, -29vw, -1px);
    background-image: url('assets/images/roach_walk.gif');
  }
  100% {
    left:40%;
    bottom: clamp(-270px, -29vw, -1px);
    background-image: url('assets/images/roach_dance.gif');
    transform: scaleX(1);
  }
`;

// Define the keyframes for the animation for larger screens
const barkbarkAnimationLargeScreen = keyframes`
  0% {
    left: 55%;
    bottom: clamp(1px, 73vw, 790px);
    transform: scaleX(-1);
    background-image: url('assets/images/roach_walk.gif');
  }
  15% {
    left: 83%;
    bottom: clamp(1px, 73vw, 790px);
    background-image: url('assets/images/roach_walk.gif');
  }
  15.1% {
    left: 83%;
    bottom: clamp(1px, 73vw, 790px);
    background-image: url('assets/images/roach_still.gif');
  }
  19.25% {
    left: 83%;
    bottom: clamp(1px, 73vw, 790px);
    animation-timing-function: linear;
  }
  19.7% {
    left: 86%;
    bottom: clamp(1px, 75vw, 810px);
    animation-timing-function: ease-in;
  }
  20% {
    left: 88%;
    bottom: clamp(1px, 73vw, 790px);
  }
  46% {
    left:88%;
    bottom: 0.9vw;
  }
  48.1% {
    background-image: url('assets/images/roach_still.gif');
    animation-timing-function: ease-in;
  }
  48.2% {
    background-image: url('assets/images/roach_walk.gif');
    animation-timing-function: linear;
  }
  52.8% { transform: scaleX(-1); }
  52.9% { transform: scaleX(1); }
  63% {
    left:88%;
    bottom: 0.9vw;
  }
  64% {
    left:83%;
    bottom: clamp(1px, 2vw, 20px);
  }
  65% {
    left:79.5%;
    bottom: clamp(1px, 2vw, 20px);
  }
  66% {
    left:76.5%;
    bottom: 0vw;
  }
  67% {
    left:74%;
    bottom: clamp(-40px, -4vw, -1px);
  }
  68% {
    left: 72%;
    bottom: clamp(-84px, -9.5vw, -1px);
  }
  76% {
    left: 72%;
    bottom: clamp(-84px, -9.5vw, -1px);
  }
  77% {
    left:69%;
    bottom: clamp(-90px, -9vw, -1px);
  }
  78% {
    left:67%;
    bottom: clamp(-95px, -9.5vw, -1px);
  }
  79% {
    left:65.5%;
    bottom: clamp(-110px, -11vw, -1px);
  }
  80% {
    left:64%;
    bottom: clamp(-150px, -15vw, -1px);
  }
  88% {
    left:64%;
    bottom: clamp(-150px, -15vw, -1px);
  }
  89% {
    left:61%;
    bottom: clamp(-150px, -15vw, -1px);
  }
  90% {
    left:58%;
    bottom: clamp(-160px, -16vw, -1px);
  }
  91% {
    left:55.5%;
    bottom: clamp(-200px, -20vw, -1px);
  }
  92% {
    left:54%;
    bottom: clamp(-220px, -24vw, -1px);
  }
  99.9% {
    left:40%;
    bottom: clamp(-270px, -29vw, -1px);
    background-image: url('assets/images/roach_walk.gif');
  }
  100% {
    left:40%;
    bottom: clamp(-270px, -29vw, -1px);
    background-image: url('assets/images/roach_dance.gif');
    transform: scaleX(1);
  }
`;

const AnimatedRoach = styled.div`
  z-index: 3;
  animation-delay: 1.7s;
  animation-duration: 13s;
  left: 55%;
  bottom: 73vw; /* Initial value for smaller screens */
  transform: scaleX(-1);
  background-image: url('assets/images/roach_walk.gif');
  background-size: contain; /* Ensure the GIF fits within the div */
  background-repeat: no-repeat;
  width: 100px; /* Adjust as needed for your GIFs */
  height: 100px; /* Adjust as needed for your GIFs */
  position: absolute; /* Assuming it's absolutely positioned within its container */
  cursor: pointer;

  animation: ${barkbarkAnimation} 13s infinite linear; /* Apply default animation */

  @media (min-width: 950px) {
    bottom: clamp(1px, 73vw, 790px); /* Override bottom for larger screens */
    animation: ${barkbarkAnimationLargeScreen} 13s infinite linear; /* Apply specific animation for larger screens */
  }
`;

const RoachAnimation: React.FC = () => {
    const audioRef = useRef<HTMLAudioElement>(null);

    const handlePlaySound = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = 0; // Rewind to start
            audioRef.current.play();
        }
    };

    return (
        <>
            <AnimatedRoach onClick={handlePlaySound} />
            <audio ref={audioRef} src="assets/audio/Roachbark.mp3" preload="auto" />
        </>
    );
};

export default RoachAnimation;
