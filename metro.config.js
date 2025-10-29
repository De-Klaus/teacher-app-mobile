const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Перенаправляем импорт react-native-safe-area-context на наш мок
config.resolver.resolveRequest = (context, moduleName, platform) => {
    if (moduleName === 'react-native-safe-area-context') {
        return {
            filePath: path.resolve(__dirname, 'src/utils/SafeAreaMock.tsx'),
            type: 'sourceFile',
        };
    }

    // Используем стандартный resolver для всех остальных модулей
    return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;

