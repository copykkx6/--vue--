<template>
  <div class="app-container">
    <header>
      <h1>🎸 Guitar Visualizer Pro</h1>
    </header>

    <main class="dashboard">
      <section class="card">
        <h3>调性与音阶</h3>
        <div class="control-row">
          <label>选择根音：</label>
          <select v-model="selectedKey">
            <option v-for="note in NOTES" :key="note" :value="note">{{ note }} Major</option>
          </select>
        </div>
        <p class="scale-info">调内音：{{ Array.from(currentScaleSet).join(' - ') }}</p>
      </section>

      <section class="card">
        <h3>调弦设定 (从1弦到6弦)</h3>
        <div class="tuning-container">
          <div v-for="(val, idx) in customTuning" :key="idx" class="tune-box">
            <span>{{ idx + 1 }}弦</span>
            <select v-model="customTuning[idx]">
              <option v-for="(note, nIdx) in NOTES" :key="nIdx" :value="nIdx">
                {{ note }}
              </option>
            </select>
          </div>
        </div>
      </section>
    </main>

    <Fretboard :scaleSet="currentScaleSet" :tuning="customTuning" />
    
    <footer class="tips">
      提示：5, 7, 9, 12 品已高亮标注。修改上方调弦下拉框可实时查看音位变化。
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue';
import { NOTES, getMajorScale, DEFAULT_TUNING } from './utils/musicLogic';
import Fretboard from './components/Fretboard.vue';

const selectedKey = ref('C');
const customTuning = reactive([...DEFAULT_TUNING]);

const currentScaleSet = computed(() => {
  return getMajorScale(selectedKey.value);
});
</script>

<style>
/* 全局基础样式 */
body {
  margin: 0;
  background-color: #f5f7fa;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.app-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

h1 { color: #2c3e50; margin-bottom: 30px; }

.dashboard {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  justify-content: center;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  min-width: 300px;
}

.card h3 { margin-top: 0; color: #7f8c8d; font-size: 0.9rem; text-transform: uppercase; }

.control-row { margin: 15px 0; }

select {
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 1rem;
  outline: none;
}

.tuning-container {
  display: flex;
  gap: 8px;
}

.tune-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.tune-box span { font-size: 12px; color: #95a5a6; }

.scale-info {
  color: #e74c3c;
  font-weight: bold;
  font-size: 0.9rem;
}

.tips { margin-top: 30px; color: #95a5a6; font-size: 0.85rem; }
</style>