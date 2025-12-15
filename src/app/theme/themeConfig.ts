import type { ThemeConfig } from 'antd';

const theme: ThemeConfig = {
  token: {
    colorPrimary: '#3b82f6', 
    borderRadius: 8,
    fontSize: 14,
  },
  components: {
    Button: {
      controlHeight: 40,
    },
  },
};

export default theme;