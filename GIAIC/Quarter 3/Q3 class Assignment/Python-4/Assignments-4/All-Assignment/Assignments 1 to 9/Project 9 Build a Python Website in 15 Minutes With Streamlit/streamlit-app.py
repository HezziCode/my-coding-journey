import streamlit as st
import pandas as pd
import random
from datetime import datetime

st.set_page_config(page_title="Student Data Generator", page_icon=":guardsman:", layout="wide")
st.title("🎓 Student Data Generator")

names = [
    "Ahsan Raza",
    "Mariam Khan",
    "Zoya Qureshi",
    "Fahad Malik",
    "Nimra Iqbal",
    "Saad Javed",
    "Laiba Sheikh",
    "Taimoor Abbas",
    "Hira Nawaz",
    "Usman Farooq",
    "Mehwish Rehman",
    "Bilal Haider",
    "Sana Yousaf",
    "Danish Ali",
    "Iqra Siddiqui"]

def assign_grade(marks):
    if marks >= 85:
        return "A"
    elif marks >= 70:
        return "B"
    elif marks >= 55:
        return "C"
    elif marks >= 40:
        return "D"
    else:
        return "F"

selected_names = random.sample(names, 15)

students = []
for i, name in enumerate(selected_names, start=1):
    marks = random.randint(40, 100)
    student = {
        "Student ID": i,
        "Name": name,
        "Age": random.randint(18, 25),
        "Grade":  assign_grade(marks),
        "Marks": marks,
    }
    students.append(student)


df = pd.DataFrame(students)
st.subheader("Generated Student Data :guardsman:")
st.dataframe(df)

st.subheader("📊 Grade Distribution")
grade_counts = df["Grade"].value_counts().sort_index()
st.bar_chart(grade_counts)

st.markdown("---")

csv_file = df.to_csv(index=False).encode('utf-8')
filename = f"student_data_{datetime.now().strftime('%Y%m%d_%H%M%S')}.csv"
st.download_button("Download CSV File", csv_file, "student.csv", "text/csv")
st.success("✅ Student Record Generated Successfully!")
st.caption("Made with ❤️ by [Hezzi]")