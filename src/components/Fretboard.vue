<template>
  <div class="fretboard-container">
    <div class="fretboard">
      <div v-for="(rootIdx, sIdx) in tuning" :key="sIdx" class="string">
        <div class="nut">
          <span class="nut-note">{{ NOTES[rootIdx % 12] }}</span>
        </div>
        
        <div v-for="fret in 12" :key="fret" class="fret-cell">
          <div 
            class="note-dot" 
            :class="{ active: isNoteInScale(rootIdx + fret) }"
          >
            {{ NOTES[(rootIdx + fret) % 12] }}
          </div>
        </div>
      </div>
    </div>

    <div class="marker-row">
      <div v-for="i in 12" :key="i" class="marker">
        <span :class="{ highlight: [5, 7, 9, 12].includes(i) }">{{ i }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { NOTES } from '../utils/musicLogic';

const props = defineProps({
  scaleSet: { type: Set, required: true },
  tuning: { type: Array, required: true }
});

const isNoteInScale = (noteIdx) => {
  const noteName = NOTES[noteIdx % 12];
  return props.scaleSet.has(noteName);
};
</script>

<style scoped>
.fretboard-container {
  margin: 20px 0;
  overflow-x: auto;
  padding-bottom: 20px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.fretboard {
  background: #3d2b1f;
  display: flex;
  flex-direction: column;
  border-right: 3px solid #b5a642;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.string {
  height: 45px;
  display: flex;
  align-items: center;
  position: relative;
}

/* 琴弦横线 */
.string::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(180deg, #ccc 0%, #888 50%, #444 100%);
  z-index: 1;
  pointer-events: none;
}

.nut {
  width: 60px;
  height: 100%;
  background: #222;
  color: #ffd700;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  font-size: 1.2rem;
  border-right: 5px solid #666;
  z-index: 10;
}

.fret-cell {
  width: 80px;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-right: 2px solid #b5a642;
  position: relative;
  z-index: 2;
}

.note-dot {
  width: 32px;
  height: 32px;
  background: #e74c3c;
  color: white;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  font-weight: bold;
  opacity: 0; /* 默认隐藏 */
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.note-dot.active {
  opacity: 1;
}

.marker-row {
  display: flex;
  margin-top: 10px;
  padding-left: 60px; /* 补偿nut的宽度 */
}

.marker {
  width: 82px; /* 80px品宽 + 2px品柱 */
  text-align: center;
  color: #666;
  font-weight: bold;
}

.highlight {
  color: #e74c3c;
  background: #ffeb3b;
  padding: 2px 6px;
  border-radius: 4px;
}
</style>