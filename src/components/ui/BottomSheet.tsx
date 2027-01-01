import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';

import {
  Pressable,
  type StyleProp,
  StyleSheet,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';

import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetSpringConfigs,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { Feather } from '@react-native-vector-icons/feather/static';

import { useTheme } from '@/hooks/use-theme';
import type { AppTheme } from '@/providers/ThemeContext';

import { Typography } from './Typography';

export interface BottomSheetProps {
  visible?: boolean;
  onClose?: () => void;
  title?: string;
  subtitle?: string;
  icon?: FeatherIconName;
  iconColor?: string;
  iconBgColor?: string;
  showHandle?: boolean;
  showClose?: boolean;
  draggable?: boolean;
  dismissOnBackdrop?: boolean;
  maxHeightRatio?: number;
  contentStyle?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  footer?: React.ReactNode;
  snapPoints?: string[];
  onDismiss?: () => void;
  keyboardBehavior?: 'interactive' | 'extend' | 'fillParent';
  keyboardBlurBehavior?: 'none' | 'restore';
  android_keyboardInputMode?: 'adjustPan' | 'adjustResize';
  enableContentPanningGesture?: boolean;
  enableHandlePanningGesture?: boolean;
}

export const BottomSheet = forwardRef<BottomSheetModal, BottomSheetProps>(
  (
    {
      visible,
      onClose,
      title,
      subtitle,
      icon,
      iconColor,
      iconBgColor,
      showHandle = true,
      showClose = false,
      draggable,
      dismissOnBackdrop = true,
      maxHeightRatio = 0.9,
      contentStyle,
      children,
      footer,
      snapPoints: propSnapPoints,
      onDismiss,
      keyboardBehavior = 'interactive',
      keyboardBlurBehavior = 'restore',
      android_keyboardInputMode = 'adjustPan',
      enableContentPanningGesture = true,
      enableHandlePanningGesture = true,
    },
    ref,
  ) => {
    const { theme } = useTheme();
    const styles = useMemo(() => createStyles(theme), [theme]);
    const { height: windowHeight } = useWindowDimensions();
    const modalRef = useRef<BottomSheetModal>(null);
    const isPresentedRef = useRef(false);

    useImperativeHandle(ref, () => modalRef.current as BottomSheetModal, []);

    useEffect(() => {
      if (visible === undefined) return;
      if (visible) {
        if (!isPresentedRef.current) {
          isPresentedRef.current = true;
          modalRef.current?.present();
        }
      } else if (isPresentedRef.current) {
        isPresentedRef.current = false;
        modalRef.current?.dismiss();
      }
    }, [visible]);

    const springConfigs = useBottomSheetSpringConfigs({
      damping: 38,
      stiffness: 460,
      mass: 0.75,
      overshootClamping: true,
    });

    const isDynamic = !propSnapPoints;
    const snapPoints = useMemo(() => propSnapPoints, [propSnapPoints]);
    const maxDynamicContentSize = useMemo(
      () => Math.round(windowHeight * maxHeightRatio),
      [windowHeight, maxHeightRatio],
    );
    const bottomPadding = 12;
    const canPan =
      draggable !== undefined ? draggable : enableContentPanningGesture;
    const canPanHandle =
      draggable !== undefined ? draggable : enableHandlePanningGesture;

    const handleModalDismiss = useCallback(() => {
      const wasPresented = isPresentedRef.current;
      isPresentedRef.current = false;
      onDismiss?.();
      if (visible === undefined || wasPresented) {
        onClose?.();
      }
    }, [onClose, onDismiss, visible]);

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          pressBehavior={dismissOnBackdrop ? 'close' : 'none'}
          opacity={0.55}
        />
      ),
      [dismissOnBackdrop],
    );

    const hasHeader = Boolean(title || subtitle || icon || showClose);
    const header = hasHeader ? (
      <View style={styles.header}>
        {showClose ? (
          <Pressable
            onPress={() => modalRef.current?.dismiss()}
            hitSlop={10}
            style={({ pressed }) => [
              styles.closeBtn,
              pressed && styles.closeBtnPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <Feather name="x" size={18} color={theme.colors.textSecondary} />
          </Pressable>
        ) : null}
        {icon ? (
          <View
            style={[
              styles.headerIconWrap,
              iconBgColor ? { backgroundColor: iconBgColor } : undefined,
            ]}
          >
            <Feather
              name={icon}
              size={20}
              color={iconColor || theme.colors.primary}
            />
          </View>
        ) : null}
        {title ? (
          <Typography
            variant="subtitle"
            weight="bold"
            align="center"
            numberOfLines={1}
            style={styles.titleText}
          >
            {title}
          </Typography>
        ) : null}
        {subtitle ? (
          <Typography
            variant="caption"
            color={theme.colors.textSecondary}
            align="center"
            style={styles.subtitle}
          >
            {subtitle}
          </Typography>
        ) : null}
      </View>
    ) : null;

    return (
      <BottomSheetModal
        ref={modalRef}
        index={0}
        snapPoints={snapPoints}
        stackBehavior="push"
        animationConfigs={springConfigs}
        onDismiss={handleModalDismiss}
        enableOverDrag={false}
        enablePanDownToClose={canPan}
        enableDynamicSizing={isDynamic}
        maxDynamicContentSize={maxDynamicContentSize}
        backdropComponent={renderBackdrop}
        keyboardBehavior={keyboardBehavior}
        keyboardBlurBehavior={keyboardBlurBehavior}
        android_keyboardInputMode={android_keyboardInputMode}
        enableContentPanningGesture={canPan}
        enableHandlePanningGesture={canPanHandle}
        backgroundStyle={styles.background}
        handleIndicatorStyle={
          showHandle ? styles.handleIndicator : styles.hiddenHandle
        }
      >
        {isDynamic ? (
          <BottomSheetView
            style={[{ paddingBottom: bottomPadding }, contentStyle]}
          >
            {header}
            {children}
            {footer ? <View style={styles.footer}>{footer}</View> : null}
          </BottomSheetView>
        ) : (
          <View
            style={[
              styles.fixedContainer,
              { paddingBottom: bottomPadding },
              contentStyle,
            ]}
          >
            {header}
            {children}
            {footer ? <View style={styles.footer}>{footer}</View> : null}
          </View>
        )}
      </BottomSheetModal>
    );
  },
);

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    background: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      backgroundColor: theme.colors.surface,
    },
    handleIndicator: {
      width: 40,
      height: 4,
      backgroundColor: theme.colors.border,
    },
    hiddenHandle: {
      display: 'none',
    },
    fixedContainer: {
      flex: 1,
    },
    header: {
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      paddingHorizontal: 20,
      paddingTop: 6,
      paddingBottom: 10,
      marginBottom: 8,
    },
    headerIconWrap: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.colors.primary + '15',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
    },
    closeBtn: {
      position: 'absolute',
      right: 16,
      top: 4,
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: theme.colors.surfaceHighlight,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2,
    },
    closeBtnPressed: {
      opacity: 0.72,
    },
    titleText: {
      textAlign: 'center',
    },
    subtitle: {
      marginTop: 2,
      textAlign: 'center',
    },
    footer: {
      marginTop: 12,
      paddingHorizontal: 20,
    },
  });

BottomSheet.displayName = 'BottomSheet';
