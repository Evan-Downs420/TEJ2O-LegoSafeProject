/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Evan & Angel
 * Created on: Jun 2026
 * This program will unlock and lock a lego safe
*/

// variables
const servoNumber1 = robotbit.Servos.S3

// setup
basic.showIcon(IconNames.Happy)

input.onButtonPressed(Button.A, function () {
    robotbit.Servo(servoNumber1, 3)
    basic.clearScreen()
    basic.showString('Locked')
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
})

input.onButtonPressed(Button.B, function () {
    robotbit.Servo(servoNumber1, 83)
    basic.clearScreen()
    basic.showString('Unlocked')
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
})
