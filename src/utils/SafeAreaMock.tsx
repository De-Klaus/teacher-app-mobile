import React, { createContext, useContext } from 'react';
import { View } from 'react-native';

// Создаем контекст с insets по умолчанию
const SafeAreaContext = createContext({
    top: 50,
    bottom: 34,
    left: 0,
    right: 0,
});

// SafeAreaProvider - провайдер контекста
export const SafeAreaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const insets = {
        top: 50,
        bottom: 34,
        left: 0,
        right: 0,
    };

    return (
        <SafeAreaContext.Provider value={insets}>
            {children}
        </SafeAreaContext.Provider>
    );
};

// Hook для получения insets
export const useSafeAreaInsets = () => {
    return useContext(SafeAreaContext);
};

// SafeAreaView - обертка (просто View с padding)
export const SafeAreaView: React.FC<{
    children: React.ReactNode;
    style?: any;
    edges?: string[];
}> = ({ children, style }) => {
    return <View style={[{ paddingTop: 50 }, style]}>{children}</View>;
};

// Другие экспорты которые могут понадобиться
export const SafeAreaInsetsContext = SafeAreaContext;
export const SafeAreaFrameContext = SafeAreaContext;

export const useSafeAreaFrame = () => ({
    x: 0,
    y: 0,
    width: 375,
    height: 812,
});

export const initialWindowMetrics = {
    frame: { x: 0, y: 0, width: 375, height: 812 },
    insets: { top: 50, left: 0, right: 0, bottom: 34 },
};

// Экспорт по умолчанию
export default {
    SafeAreaProvider,
    SafeAreaView,
    useSafeAreaInsets,
    useSafeAreaFrame,
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
    initialWindowMetrics,
};
