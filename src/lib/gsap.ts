import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register once, at module level, never inside a re-rendering component.
gsap.registerPlugin(ScrollTrigger, Flip, Draggable, useGSAP)

export { Draggable, Flip, gsap, ScrollTrigger, useGSAP }
