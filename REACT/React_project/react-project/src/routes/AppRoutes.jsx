import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'
import Day01App from '../pages/Day-01/Day01App'
import Day02App from '../pages/Day-02/Day02App'
import Day03App from '../pages/Day-03/Day03App'
import Day04App from '../pages/Day-04/Day04App'
import Day05App from '../pages/Day-05/Day05App'
import Day06App from '../pages/Day-06/Day06App'
import Day07App from '../pages/Day-07/Day07App'
import Day08App from '../pages/Day-08/Day08App'
import Day09App from '../pages/Day-09/Day09App'

const DayWrapper = ({ children }) => (
  <div className="animate-fade-in-up bg-white/90 backdrop-blur-md border border-pink-200/80 rounded-3xl shadow-xl shadow-pink-200/40 overflow-hidden ring-1 ring-white/80">
    {children}
  </div>
)

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route
          path="day-01"
          element={
            <DayWrapper>
              <Day01App />
            </DayWrapper>
          }
        />
        <Route
          path="day-02"
          element={
            <DayWrapper>
              <Day02App />
            </DayWrapper>
          }
        />
        <Route
          path="day-03"
          element={
            <DayWrapper>
              <Day03App />
            </DayWrapper>
          }
        />
        <Route
          path="day-04/*"
          element={
            <DayWrapper>
              <Day04App />
            </DayWrapper>
          }
        />
        <Route
          path="day-05/*"
          element={
            <DayWrapper>
              <Day05App />
            </DayWrapper>
          }
        />
        <Route
          path="day-06/*"
          element={
            <DayWrapper>
              <Day06App />
            </DayWrapper>
          }
        />
        <Route
          path="day-07"
          element={
            <DayWrapper>
              <Day07App />
            </DayWrapper>
          }
        />
        <Route
          path="day-08/*"
          element={
            <DayWrapper>
              <Day08App />
            </DayWrapper>
          }
        />
        <Route
          path="day-09"
          element={
            <DayWrapper>
              <Day09App />
            </DayWrapper>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
