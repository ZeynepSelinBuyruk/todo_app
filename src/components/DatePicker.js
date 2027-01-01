import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { monthOf, monthTitle, moveMonth, weekDays, weeksOf } from '../calendar';
import { shared } from '../styles';
import { isValidDate, today } from '../tasks';

// A field that opens a month to pick a day from. An empty value means no date.
export default function DatePicker({ value, onChange, theme }) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(monthOf(isValidDate(value) ? value : today()));

  const pick = (day) => {
    onChange(day);
    setOpen(false);
  };

  const arrow = (label, text, step) => (
    <TouchableOpacity
      onPress={() => setMonth(moveMonth(month, step))}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={styles.arrow}
    >
      <Text style={[styles.arrowText, { color: theme.primary }]}>{text}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      <View style={styles.field}>
        <TouchableOpacity
          style={[
            shared.input,
            styles.value,
            { backgroundColor: theme.inputBackground, borderColor: theme.border },
          ]}
          onPress={() => setOpen(!open)}
          accessibilityRole="button"
          accessibilityLabel={value ? `Due date ${value}` : 'Choose a due date'}
          accessibilityState={{ expanded: open }}
        >
          <Text style={{ fontSize: 16, color: value ? theme.text : theme.textSecondary }}>
            {value || 'Due date'}
          </Text>
        </TouchableOpacity>
        {value !== '' && (
          <TouchableOpacity
            onPress={() => pick('')}
            accessibilityRole="button"
            accessibilityLabel="Remove the due date"
            style={styles.arrow}
          >
            <Text style={[styles.arrowText, { color: theme.deleteButton }]}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      {open && (
        <View style={[styles.calendar, { borderColor: theme.border }]}>
          <View style={styles.row}>
            {arrow('Previous month', '‹', -1)}
            <Text style={{ color: theme.text, fontWeight: '600' }}>{monthTitle(month)}</Text>
            {arrow('Next month', '›', 1)}
          </View>
          <View style={styles.row}>
            {weekDays.map((name) => (
              <Text key={name} style={[styles.day, styles.dayText, { color: theme.textSecondary }]}>
                {name}
              </Text>
            ))}
          </View>
          {weeksOf(month).map((week, i) => (
            <View key={i} style={styles.row}>
              {week.map((day, j) =>
                day === null ? (
                  <View key={j} style={styles.day} />
                ) : (
                  <TouchableOpacity
                    key={j}
                    onPress={() => pick(day)}
                    accessibilityRole="button"
                    accessibilityLabel={day}
                    accessibilityState={{ selected: day === value }}
                    style={[styles.day, day === value && { backgroundColor: theme.primary }]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        { color: day === value ? '#fff' : theme.text },
                        day === today() && styles.today,
                      ]}
                    >
                      {Number(day.slice(8))}
                    </Text>
                  </TouchableOpacity>
                )
              )}
            </View>
          ))}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  field: { flexDirection: 'row' },
  value: { flex: 1, justifyContent: 'center' },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  arrowText: { fontSize: 26 },
  calendar: { borderWidth: 1, borderRadius: 8, padding: 6, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  day: { flex: 1, height: 36, borderRadius: 18, justifyContent: 'center' },
  dayText: { textAlign: 'center', fontSize: 13 },
  today: { fontWeight: 'bold', textDecorationLine: 'underline' },
});
